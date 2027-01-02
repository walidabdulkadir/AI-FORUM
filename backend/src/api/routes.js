import express from "express";
import { questionRouter } from "./question/routes/question.routes.js";
import { answerRouter } from "./answers/routes/Answer.routes.js";
import { authRouter } from "./auth/routes/auth.route.js";
import router from "../../src/api/rag/routes/rag.route.js";

export const mainRouter = express.Router();

//Auth routes
mainRouter.use("/auth", authRouter);

//Question routes
mainRouter.use("/questions", questionRouter);

// Answer routes
mainRouter.use("/answers", answerRouter);

// RAG routes
mainRouter.use("/rag/documents", ragRouter);
