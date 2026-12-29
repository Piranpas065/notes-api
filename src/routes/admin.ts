import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { requireRole } from "../middleware/requireRole.js";
import * as adminController from "../controller/admin.js";

const router = Router();

router.use(requireAuth, requireRole("ADMIN"));

router.get("/users", adminController.getUsers);

export default router;
