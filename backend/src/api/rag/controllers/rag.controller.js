// backend/src/api/rag/controllers/rag.controller.js
import { queryRagDocumentService } from "../services/queryRagDocument.service.js";

export const queryRagDocumentController = async (req, res, next) => {
  try {
    const { documentId } = req.params;
    const { question, topK } = req.body;
    const userId = req.user?.id || req.user?.user_id; // match your authentication.js payload

    if (!documentId) {
      return res.status(400).json({ error: "documentId is required" });
    }
    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({ error: "question is required" });
    }

    const result = await queryRagDocumentService({
      documentId,
      userId,
      question: question.trim(),
      topK,
    });

    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};