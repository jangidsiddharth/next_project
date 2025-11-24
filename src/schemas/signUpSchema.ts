import { z } from "zod";

export const usernameValidation = z
  .string()
  .min(2, "username must be at least 2 characters")
  .max(20)
  .regex(/^[a-zA-Z0-9_]+$/);

export const signUpSchema = z.object({
  name: usernameValidation,
  email: z.string().email({ message: "invalid email" }),
  password: z.string().min(5, "password must be at least 5 characters"),
});
