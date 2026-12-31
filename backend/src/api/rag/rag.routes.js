// backend/src/api/rag/rag.routes.js
import { Router } from "express";
import { queryRagDocumentController } from "./controllers/rag.controller.js";
import authentication from "../../middleware/authentication.js";

const router = Router();

// T-23: POST /api/rag/documents/:documentId/query
router.post("/documents/:documentId/query", authentication, queryRagDocumentController);

export default router;