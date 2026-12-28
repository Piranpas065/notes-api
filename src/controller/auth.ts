import type { Request, Response } from "express";
import * as authService from "../service/auth.js";
import { sendSuccess } from "../utils/response.js";
import { UnauthorizedError } from "../errors/AppError.js";
import { REFRESH_TOKEN_MS } from "../utils/refreshToken.js";

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/api/v1/auth",
};

export async function register(req: Request, res: Response) {
  const { name, email, password } = req.body;
  const user = await authService.registerUser({ name, email, password });
  sendSuccess(res, user, 201);
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const { accessToken, refreshToken } = await authService.loginUser({ email, password });

  res.cookie("refreshToken", refreshToken, {
    ...refreshCookieOptions,
    maxAge: REFRESH_TOKEN_MS,
  });

  sendSuccess(res, { accessToken }, 200);

}

export async function me(req: Request, res: Response) {
  const user = await authService.getUserById(req.user!.id);
  if (!user) throw new UnauthorizedError();
  sendSuccess(res, user, 200);
}

export async function refresh(req: Request, res: Response) {
  const oldToken = req.cookies.refreshToken;
  if (typeof oldToken !== "string") throw new UnauthorizedError("Invalid refresh token");

  const { accessToken, refreshToken } = await authService.rotateRefreshToken(oldToken);

  res.cookie("refreshToken", refreshToken, {
    ...refreshCookieOptions,
    maxAge: REFRESH_TOKEN_MS,
  });

  sendSuccess(res, { accessToken }, 200);
}

export async function logout(req: Request, res: Response) {
  const token = req.cookies.refreshToken;
  if (typeof token === "string") await authService.revokeRefreshToken(token);

  res.clearCookie("refreshToken", refreshCookieOptions);
  res.status(204).send();
}
