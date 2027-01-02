import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { getDocumentMetaController } from "../controller/rag.controller.js";
import { documentIdParamValidation } from "../validation/rag.validation.js";

const ragRouter = express.Router();
ragRouter.use(authenticateUser);

// GET /api/rag/documents/:documentId
ragRouter.get(
  "/:documentId",
  documentIdParamValidation,
  getDocumentMetaController,
);


export default ragRouter;
