import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().trim().min(2).max(50),

    email: z.email().trim().max(254).transform((value)=> value.toLowerCase()),

    password: z.string().min(8).refine(
        (value) => Buffer.byteLength(value, "utf8") <= 72,
        "Password must not exceed 72 UTF-8 bytes"
    )
});

export const loginSchema = z.object({
  email: z.email()
    .trim()
    .max(254)
    .transform((value) => value.toLowerCase()),

  password: z.string()
    .min(1, "Password is required")
    .refine(
      (value) => Buffer.byteLength(value, "utf8") <= 72,
      "Password must not exceed 72 UTF-8 bytes"
    )
});