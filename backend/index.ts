import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { boardRouter, userRouter } from "./src/routes";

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

app.use("/api/users", userRouter);
app.use("/api/boards", boardRouter);

app.listen(process.env.PORT as String, () => {
  console.log(`🚀 Server is running on port ${process.env.PORT}`);
});
