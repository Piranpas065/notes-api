import { rateLimit } from "express-rate-limit";
import { AppError } from "../errors/AppError.js";

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (_req, _res, next) => {
    next(new AppError(429, "TOO_MANY_REQUESTS", "Too many login attempts. Try again later"));
  },
});

export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 min
    limit: 300,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (_req, _res, next) => {
        next(new AppError(429, "TOO_MANY_REQUESTS", "Too many requests. Try again later"));
    },
});