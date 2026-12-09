import z from "zod";

export const createBoardSchema = z.object({
  boardTitle: z.string().min(1, "Board title is required"),
  boardBackgroundUrl: z.string().min(1, "Board background url is required"),
});

export type typeCreateBoardSchema = z.infer<typeof createBoardSchema>;
