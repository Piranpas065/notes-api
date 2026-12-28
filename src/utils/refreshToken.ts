import { createHash, randomBytes } from "node:crypto";

export const REFRESH_TOKEN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function generateRefreshToken() {
  return randomBytes(32).toString("hex");
}

export function hashRefreshToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}