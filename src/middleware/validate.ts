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

export const validateQuery =
  (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      const { formErrors, fieldErrors } = z.flattenError(result.error);
      throw new ValidationError("Invalid query parameters", {
        formErrors,
        fieldErrors,
      });
    }
    // req.query is read-only in Express 5
    res.locals.query = result.data;
    next();
  };

  export const validateParams =
  (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
      const { formErrors, fieldErrors } = z.flattenError(result.error);
      throw new ValidationError("Invalid note ID", {
        formErrors,
        fieldErrors,
      });
    }
    // req.params is read-only in Express 5
    res.locals.params = result.data;
    next();
  };
