import z from "zod";

export const signupSchema = z.object({
  name: z.string().min(1, "name is required"),
  username: z.string().trim().min(1, "Username is required"),
  email: z.email(),
  password: z.string().min(8, "Password should be 8 characters long"),
});

export type typeSignupSchema = z.infer<typeof signupSchema>;
