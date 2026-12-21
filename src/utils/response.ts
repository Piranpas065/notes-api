import type { Response } from "express";

export function sendSuccess(
  res: Response,
  data: unknown,
  statusCode: number = 200,
  meta?: object,
) {
  return res.status(statusCode).json({
    success: true,
    data,
    ...(meta && { meta }),
  });
}