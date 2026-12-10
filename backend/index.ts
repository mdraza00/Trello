import express, { type Request, type Response } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import {
  boardRouter,
  userRouter,
  listRouter,
  listTaskRouter,
} from "./src/routes";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["*"],
    credentials: true,
  }),
);

app.use(express.json());

app.use(cookieParser());

app.get("/", (req: Request, res: Response) => {
  return res.json({ message: "🚀 Server is up and running! 🚀" });
});

app.use("/api/users", userRouter);
app.use("/api/boards", boardRouter);
app.use("/api/lists", listRouter);
app.use("/api/tasks", listTaskRouter);

app.listen(process.env.PORT ?? 8080, () => {
  console.log(`🚀 Server is running on port ${process.env.PORT}`);
});
