import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { responseFormatter } from "../utils";
import type { IReqUser } from "../types";

export async function authorize(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const authCookie = req.cookies["Authorization"];
    if (authCookie === undefined) {
      return res
        .status(401)
        .json(
          responseFormatter(
            "Incorrect email or password!",
            undefined,
            undefined,
          ),
        );
    }
    const [bearer, token] = authCookie.split(" ");
    if (bearer !== "Bearer" || token == undefined) {
      return res
        .status(401)
        .json(
          responseFormatter(
            "Incorrect email or password!",
            undefined,
            undefined,
          ),
        );
    }
    const data = jwt.verify(token, process.env.JWT_TOKEN as string) as IReqUser;

    req.user = data;
    next();
  } catch (err) {
    return res
      .status(401)
      .json(
        responseFormatter("Incorrect email or password!", undefined, undefined),
      );
  }
}
