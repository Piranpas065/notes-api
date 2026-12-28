import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().trim().min(1, "Name must be at least 1 character long").max(100, "Name must be at most 100 characters long"),
    email: z.email("Invalid email address").max(255, "Email must be at most 255 characters long").toLowerCase(),
    password: z.string().min(8, "Password must be at least 8 characters long").max(72, "Password must be at most 72 characters long")
});

export const loginSchema = z.object({
    email: z.email("Invalid email address").max(255, "Email must be at most 255 characters long").toLowerCase(),
    password: z.string().min(1, "Password must be at least 1 character long").max(72, "Password must be at most 72 characters long")
});

