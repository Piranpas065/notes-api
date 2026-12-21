import { z } from "zod";

export const createNoteSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters long").max(100, "Title must be at most 100 characters long"),
  content: z.string().max(5000, "Content must be at most 5000 characters long"),
  tags: z.array(z.string()).max(5, "Tags must be an array of at most 5 strings")
});

export const updateNoteSchema = createNoteSchema;

export const patchNoteSchema =  createNoteSchema.partial();

export const listNotesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  tag: z.string().trim().optional(),
  sort: z.enum(["createdAt", "-createdAt", "title", "-title"]).default("-createdAt")
});

export type ListNotesQuery = z.infer<typeof listNotesQuerySchema>;