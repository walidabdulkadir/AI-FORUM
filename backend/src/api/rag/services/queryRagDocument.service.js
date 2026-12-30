import { GoogleGenAI, Type } from "@google/genai";
import {
  findDocumentByIdAndUser,
  getChunksByDocumentId,
} from "../repositories/rag.repository.js";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Helper: cosine similarity between two numeric arrays
const cosineSimilarity = (vecA, vecB) => {
  if (!Array.isArray(vecA) || !Array.isArray(vecB) || vecA.length !== vecB.length) {
    return 0;
  }
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dot += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
};

// Helper: embed text using Gemini embedding model
const embedQuery = async (text) => {
  const res = await ai.models.embedContent({
    model: "text-embedding-004",
    contents: text,
  });
  return res.embeddings?.[0]?.values || [];
};

export const queryRagDocumentService = async ({
  documentId,
  userId,
  question,
  topK = 5,
}) => {
  // 1. Verify document ownership and readiness
  const doc = await findDocumentByIdAndUser(documentId, userId);
  if (!doc) {
    const err = new Error("Document not found");
    err.statusCode = 404;
    throw err;
  }
  if (doc.status && doc.status !== "ready") {
    const err = new Error(`Document is not ready (status: ${doc.status})`);
    err.statusCode = 409;
    throw err;
  }

  // 2. Fetch chunks from MySQL
  const rawChunks = await getChunksByDocumentId(documentId);
  if (!rawChunks.length) {
    return {
      documentId,
      question,
      answer: "This document has no indexed content yet.",
      grounded: false,
      citations: [],
    };
  }

  // 3. Embed the question and rank chunks by cosine similarity
  const queryEmbedding = await embedQuery(question);

  const scoredChunks = rawChunks
    .map((chunk) => {
      const parsedEmbedding =
        typeof chunk.embedding === "string"
          ? JSON.parse(chunk.embedding)
          : chunk.embedding;

      return {
        id: chunk.id,
        page: chunk.page_number ?? null,
        text: chunk.chunk_text,
        score: cosineSimilarity(queryEmbedding, parsedEmbedding),
      };
    })
    .filter((c) => c.score >= 0.25)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.min(Number(topK) || 5, 10));

  // 4. Abstain cleanly if nothing relevant was found
  if (scoredChunks.length === 0) {
    return {
      documentId,
      question,
      answer:
        "I could not find enough information in this document to answer that question.",
      grounded: false,
      citations: [],
    };
  }

  // 5. Build strict context block
  const context = scoredChunks
    .map(
      (c, idx) =>
        `[Source ${idx + 1} | chunkId: ${c.id}${c.page ? ` | page: ${c.page}` : ""}]\n${c.text}`
    )
    .join("\n\n");

  // 6. Call Gemini with structured output schema (same pattern as T-18)
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Context:\n${context}\n\nQuestion:\n${question}`,
    config: {
      systemInstruction:
        "Answer ONLY using the provided Context. If the Context does not support an answer, set grounded to false and state that the document does not contain the answer. Always cite the chunkId and page you used.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          answer: { type: Type.STRING },
          grounded: { type: Type.BOOLEAN },
          citations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                chunkId: { type: Type.INTEGER },
                page: { type: Type.INTEGER },
                quote: { type: Type.STRING },
              },
              required: ["chunkId", "quote"],
            },
          },
        },
        required: ["answer", "grounded", "citations"],
      },
    },
  });

  // 7. Safely parse model response
  let parsed;
  try {
    parsed = JSON.parse(response.text);
  } catch {
    const err = new Error("Failed to parse AI response");
    err.statusCode = 502;
    throw err;
  }

  return {
    documentId,
    question,
    ...parsed,
  };
};