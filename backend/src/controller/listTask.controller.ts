import type { Request, Response } from "express";
import type { typeCreateListTaskSchema } from "../schema";
import { responseFormatter } from "../utils";
import { ListTask } from "../prisma/db";

export async function createListTask(req: Request, res: Response) {
  try {
    const { listId, title } = req.body as typeCreateListTaskSchema;

    const listTask = await ListTask.select("listId", "id", "title").create({
      listId,
      title,
    });

    return res
      .status(200)
      .json(
        responseFormatter("Task created successfully", listTask, undefined),
      );
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json(responseFormatter("Something went wrong.", undefined, err));
  }
}

export async function getListTasksByListId(req: Request, res: Response) {
  try {
    const listTasks = await ListTask.select("listId", "id", "title")
      .where((listTask) => listTask.listId.eq(Number(req.params["listId"])))
      .all();
    return res
      .status(200)
      .json(responseFormatter("Tasks found successfully", ListTask, undefined));
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json(responseFormatter("Something went wrong.", undefined, err));
  }
}
