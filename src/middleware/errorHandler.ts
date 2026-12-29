import type { Request, Response, NextFunction } from "express";
import { AppError, ValidationError } from "../errors/AppError.js";
import { Prisma } from "../generated/prisma/client.js";

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: err.message,
        requestId: req.id,
        ...(err instanceof ValidationError && { details: err.details }),
      },
    });
  }

  if (err instanceof SyntaxError && "type" in err && err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      error: {
        code: "INVALID_JSON",
        message: "Invalid JSON payload",
        requestId: req.id,
      },
    });
  }

  if (err instanceof Error && "type" in err && err.type === "entity.too.large") {
    return res.status(413).json({
      success: false,
      error: {
        code: "PAYLOAD_TOO_LARGE",
        message: "Request body is too large",
        requestId: req.id,
      },
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    const dbErrors: Record<string, { status: number; code: string; message: string }> = {
      P2002: { status: 409, code: "CONFLICT", message: "This value already exists" },
      P2025: { status: 404, code: "NOT_FOUND", message: "Record not found" },
      P2003: { status: 400, code: "INVALID_REFERENCE", message: "A related record does not exist" },
    };
    const known = dbErrors[err.code];
    if (known) {
      return res.status(known.status).json({
        success: false,
        error: { code: known.code, message: known.message, requestId: req.id },
      });
    }
  }

  // The user gets a general message. The stack trace goes to the log only
  req.log.error({ err }, "Unhandled error");
  return res.status(500).json({
    success: false,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Something went wrong",
      requestId: req.id,
    },
  });
}
