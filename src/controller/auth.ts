import type { Request, Response } from "express";
import * as authService from "../service/auth.js";
import { sendSuccess } from "../utils/response.js";

export async function register(req: Request, res: Response) {
  const { name, email, password } = req.body;
  const user = await authService.registerUser({ name, email, password });
  sendSuccess(res, user, 201);
}
