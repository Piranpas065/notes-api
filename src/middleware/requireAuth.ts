import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { UnauthorizedError } from "../errors/AppError.js";
import type { Role } from "../generated/prisma/client.js";

// req.user nu onnu irukku nu TypeScript-ku solrom
declare global {
  namespace Express {
    interface Request {
      user?: { id: number; role: Role };
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is missing");

  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    throw new UnauthorizedError("Invalid authorization header");
  }

  const token = header.slice(7); 

  try {
    const payload = jwt.verify(token, secret) as { id: number; role: Role };
    req.user = { id: payload.id, role: payload.role };
  } catch {
    throw new UnauthorizedError("Invalid or expired token");
  }

  next();
}