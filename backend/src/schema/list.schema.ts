import z from "zod";

export const createListSchema = z.object({
  title: z.string().min(1, "title is required"),
  boardId: z.number("boardId is required"),
});

export type typeCreateListSchema = z.infer<typeof createListSchema>;
