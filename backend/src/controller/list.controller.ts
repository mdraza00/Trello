import type { Request, Response } from "express";
import type { typeCreateListSchema } from "../schema";
import { responseFormatter } from "../utils";
import { List } from "../prisma/db";

export async function createList(req: Request, res: Response) {
  try {
    const { boardId, title } = req.body as typeCreateListSchema;

    const list = await List.select("boardId", "id", "title").include("listTasks").create({
      boardId,
      title,
    });

    return res
      .status(200)
      .json(responseFormatter("List created successfully", list, undefined));
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json(responseFormatter("Something went wrong.", undefined, err));
  }
}

export async function getListsByBoardId(req: Request, res: Response) {
  try {
    const lists = await List.select("boardId", "id", "title").include("listTasks")
      .where((list) => list.boardId.eq(Number(req.params["boardId"])))
      .all();
    return res
      .status(200)
      .json(responseFormatter("Lists found successfully", lists, undefined));
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json(responseFormatter("Something went wrong.", undefined, err));
  }
}
