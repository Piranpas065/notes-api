import type { Request, Response, NextFunction } from "express";
import { z, type ZodType } from "zod";
import { ValidationError } from "../errors/AppError.js";

export const validate =
  (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const { formErrors, fieldErrors } = z.flattenError(result.error);
      throw new ValidationError("Validation failed", {
        formErrors,
        fieldErrors,
      });
    }
    req.body = result.data;
    next();
  };
