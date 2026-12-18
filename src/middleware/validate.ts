import type { Request, Response, NextFunction } from "express";
import { z, type ZodType } from "zod";

export const validate =
  (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const { formErrors, fieldErrors } = z.flattenError(result.error);
      return res.status(400).json({ errors: { formErrors, fieldErrors } });
    }
    req.body = result.data;
    next();
  };
