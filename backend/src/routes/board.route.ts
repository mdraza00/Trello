import { Router } from "express";
import { authorize, bodyValidator } from "../middleware";
import { createBoard, getBoardById, getMyBoards } from "../controller";
import { createBoardSchema } from "../schema";

const boardRouter = Router();

boardRouter.post("/", bodyValidator(createBoardSchema), authorize, createBoard);
boardRouter.get("/", authorize, getMyBoards);

boardRouter.get("/:boardId", authorize, getBoardById);

export { boardRouter };
