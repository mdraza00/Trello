import { Router } from "express";
import { getMyInfo, login, signup } from "../controller";
import { authorize, bodyValidator } from "../middleware";
import { loginSchema, signupSchema } from "../schema";
const userRouter = Router();

userRouter.post("/login", bodyValidator(loginSchema), login);

userRouter.post("/signup", bodyValidator(signupSchema), signup);

userRouter.get("/my-info", authorize, getMyInfo);

export { userRouter };
