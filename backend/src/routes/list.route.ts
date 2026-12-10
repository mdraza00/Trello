import { Router } from "express";
import { authorize, bodyValidator } from "../middleware";
import { createList, getListsByBoardId } from "../controller";
import { createListSchema } from "../schema";

const listRouter = Router();

listRouter.post("/", authorize, bodyValidator(createListSchema), createList);

listRouter.get("/:boardId", authorize, getListsByBoardId);

export { listRouter };
