import type { Request, Response, NextFunction } from "express";
import z, { ZodError } from "zod";
import { responseFormatter } from "../utils";

export function bodyValidator(zodSchema: z.ZodObject) {
  return function (req: Request, res: Response, next: NextFunction) {
    try {
      zodSchema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res
          .status(422)
          .json(
            responseFormatter(
              "Please provide valid input",
              undefined,
              z.flattenError(error),
            ),
          );
      }
      return res
        .json(500)
        .json(responseFormatter("Something went wrong", undefined, error));
    }
  };
}
