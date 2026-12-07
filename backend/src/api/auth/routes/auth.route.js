
import express from "express";

import {
  loginController,
  registerController,
} from "../controller/auth.controller.js";

import {
  loginValidation,
  registerValidation,
} from "../validation/auth.validation.js";

export const authRouter = express.Router();

/**
 * @route POST /api/auth/login
 * @desc Authenticate user and get token
 * @access Public
 */
authRouter.post("/login", loginValidation, loginController);

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
authRouter.post("/register", registerValidation, registerController);
