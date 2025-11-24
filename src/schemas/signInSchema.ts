import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().email({ message: "Email is not valid." }),
  password: z.string().min(5, "Password must be 5 character"),
});
