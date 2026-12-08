import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { userRouter } from "./src/routes";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:8081"],
    methods: ["*"],
    credentials: true,
  }),
);

app.use(express.json());

app.use(cookieParser());

app.use("/api/users", userRouter);

app.listen(9000, () => {
  console.log("🚀 Server is running on port 9000");
});
