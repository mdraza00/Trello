import z from "zod";

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password should be 8 characters long"),
});

export type typeLoginSchema = z.infer<typeof loginSchema>;
