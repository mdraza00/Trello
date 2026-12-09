import type { Request, Response } from "express";
import { responseFormatter } from "../utils";
import type { IReqUser } from "../types";
import type { typeCreateBoardSchema } from "../schema";
import { and } from "@prisma/orm-postgres/orm-client";
import { Board } from "../prisma/db";

export async function createBoard(req: Request, res: Response) {
  try {
    const user: IReqUser = req.user!;
    const { boardBackgroundUrl, boardTitle } =
      req.body as typeCreateBoardSchema;

    const board = await Board.select(
      "id",
      "boardTitle",
      "boardBackground",
    ).create({
      boardBackground: boardBackgroundUrl,
      boardTitle,
      userId: user.id,
    });

    return res
      .status(200)
      .json(responseFormatter("Board created successfully", board, undefined));
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json(responseFormatter("Something went wrong.", undefined, err));
  }
}

export async function getMyBoards(req: Request, res: Response) {
  try {
    const user: IReqUser = req.user!;

    const boards = await Board.select("id", "boardTitle", "boardBackground")
      .where((b) => b.userId.eq(user.id))
      .all();

    return res
      .status(200)
      .json(responseFormatter("Boards found successfully", boards, undefined));
  } catch (err) {
    return res
      .status(500)
      .json(responseFormatter("Something went wrong.", undefined, err));
  }
}

export async function getBoardById(req: Request, res: Response) {
  try {
    const user: IReqUser = req.user!;
    const boardId = Number(req.params["boardId"]);

    const board = await Board.select("id", "boardTitle", "boardBackground")
      .where((b) => and(b.userId.eq(user.id), b.id.eq(boardId ?? -1)))
      .first();

    return res
      .status(200)
      .json(responseFormatter("Boards found successfully", board, undefined));
  } catch (err) {
    return res
      .status(500)
      .json(responseFormatter("Something went wrong.", undefined, err));
  }
}
