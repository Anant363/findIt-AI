import express from "express";

import { register, login, getMe } from "../controllers/auth.controller.js";
import validate from "../middleware/validate.middleware.js";
import { registerSchema, loginSchema } from "../validators/auth.validator.js";
import {protect, restrictTo} from "../middleware/auth.middleware.js";
import { loginLimiter, registerLimiter } from "../middleware/rate-limit.middleware.js";

const router = express.Router();

router.post("/register", registerLimiter, validate(registerSchema), register);

router.post("/login", loginLimiter, validate(loginSchema), login);

router.get("/me", protect, getMe);
export default router;