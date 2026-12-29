import { Router } from "express";
import { validate } from "../middleware/validate.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { loginSchema, registerSchema } from "../schemas/auth.js";
import * as authController from "../controller/auth.js";
import { loginLimiter } from "../middleware/rateLimit.js";

const router = Router();

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", loginLimiter, validate(loginSchema),authController.login);
router.post("/refresh", authController.refresh);
router.post("/logout", authController.logout);
router.get("/me", requireAuth, authController.me);

export default router;
