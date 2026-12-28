import type { Request, Response } from "express";
import * as authService from "../service/auth.js";
import { sendSuccess } from "../utils/response.js";
import { UnauthorizedError } from "../errors/AppError.js";

export async function register(req: Request, res: Response) {
  const { name, email, password } = req.body;
  const user = await authService.registerUser({ name, email, password });
  sendSuccess(res, user, 201);
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = await authService.loginUser({ email, password });
  sendSuccess(res, user, 200);
}

export async function me(req: Request, res: Response) {
  const user = await authService.getUserById(req.user!.id);
  if (!user) throw new UnauthorizedError();
  sendSuccess(res, user, 200);
}
