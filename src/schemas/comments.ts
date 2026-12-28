import { z } from "zod";

export const commentBodySchema = z.object({
  content: z
    .string()   
    .trim()
    .min(1, "Content must be at least 1 character long")
    .max(1000, "Content must be at most 1000 characters long"),
  userId: z.coerce.number().int().min(1).max(2147483647),
});

export const createCommentSchema = commentBodySchema;
