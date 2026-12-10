import { Router } from "express";
import { authorize, bodyValidator } from "../middleware";
import { createListTask, getListTasksByListId } from "../controller";
import { createListTaskSchema } from "../schema";

const listTaskRouter = Router();

listTaskRouter.post(
  "/",
  authorize,
  bodyValidator(createListTaskSchema),
  createListTask,
);

listTaskRouter.get("/:listId", authorize, getListTasksByListId);

export { listTaskRouter };
