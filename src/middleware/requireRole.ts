import type { Request, Response, NextFunction } from "express";
import type { Role } from "../generated/prisma/client.js";
import { ForbiddenError } from "../errors/AppError.js";

export const requireRole =
  (role: Role) => (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== role) {
      throw new ForbiddenError("You are not authorized to access this resource");
    }

    next();
  };