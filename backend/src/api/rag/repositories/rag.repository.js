// backend/src/api/rag/repositories/rag.repository.js
import pool from "../../../db/config.js";

/**
 * Find a RAG document owned by the given user.
 */
export const findDocumentByIdAndUser = async (documentId, userId) => {
  const [rows] = await pool.query(
    `SELECT id, user_id, title, status
     FROM rag_documents
     WHERE id = ? AND user_id = ?
     LIMIT 1`,
    [documentId, userId]
  );
  return rows[0] || null;
};

/**
 * Fetch all stored chunks + embeddings for a specific document.
 */
export const getChunksByDocumentId = async (documentId) => {
  const [rows] = await pool.query(
    `SELECT id, document_id, page_number, chunk_text, embedding
     FROM rag_chunks
     WHERE document_id = ?`,
    [documentId]
  );
  return rows;
};