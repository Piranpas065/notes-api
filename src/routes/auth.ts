import { Router } from "express";
import { validate } from "../middleware/validate.js";
import { registerSchema } from "../schemas/auth.js";
import * as authController from "../controller/auth.js";

const router = Router();

router.post("/register", validate(registerSchema), authController.register);

export default router;
