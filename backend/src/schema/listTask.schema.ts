import z from "zod";

export const createListTaskSchema = z.object({
  title: z.string().min(1, "title is required"),
  listId: z.number("listId is required"),
});

export type typeCreateListTaskSchema = z.infer<typeof createListTaskSchema>;
