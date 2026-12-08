import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { responseFormatter } from "../utils";
import type { typeLoginSchema, typeSignupSchema } from "../schema";
import { User } from "../prisma/db";
import { or } from "@prisma/orm-postgres/orm-client";
import type { IReqUser } from "../types";

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body as typeLoginSchema;
    const user = await User.where({ email }).first();
    if (user == null) {
      return res
        .status(401)
        .json(responseFormatter("Incorrect email or password.", undefined, undefined));
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (isPasswordCorrect === false) {
      return res
        .status(401)
        .json(responseFormatter("Incorrect email or password.", undefined, undefined));
    }
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_TOKEN as string,
    );

    res.cookie("Authorization", `Bearer ${token}`, {
      httpOnly: true,
      sameSite: "strict",
    });

    return res.status(200).json(
      responseFormatter(
        "Login successful.",
        {
          id: user.id,
          email: user.email,
          name: user.name,
          username: user.username,
        },
        undefined,
      ),
    );
  } catch (err) {
    return res
      .status(500)
      .json(responseFormatter("Something went wrong.", undefined, err));
  }
}

export async function signup(req: Request, res: Response) {
  try {
    const { name, username, email, password } = req.body as typeSignupSchema;
    const existingUser = await User.where((u) =>
      or(u.email.eq(email), u.username.eq(username)),
    ).first();

    if (existingUser !== null) {
      return res
        .status(422)
        .json(
          responseFormatter(
            "User with this email or username already exists.",
            undefined,
            undefined,
          ),
        );
    }

    const hashedPassword = await bcrypt.hash(password, 14);
    const user = await User.select("id", "email", "name", "username").create({
      name,
      username,
      email,
      password: hashedPassword,
    });
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_TOKEN as string,
    );
    res.cookie("Authorization", `Bearer ${token}`, {
      httpOnly: true,
      sameSite: "strict",
    });
    return res
      .status(200)
      .json(responseFormatter("User created successfully.", user, undefined));
  } catch (err) {
    return res
      .status(500)
      .json(responseFormatter("Something went wrong.", undefined, err));
  }
}

export async function getMyInfo(req: Request, res: Response) {
  try {
    const { id, email } = req.user as IReqUser;
    const user = await User.select("id", "name", "username", "email")
      .where({ id: id, email: email })
      .first();
    if (user == null) {
      res.cookie("Authorization", null);
      return res
        .status(401)
        .json(responseFormatter("Unauthorized.", undefined, undefined));
    }

    return res
      .status(200)
      .json(
        responseFormatter(
          "User information found successfully.",
          user,
          undefined,
        ),
      );
  } catch (err) {
    return res
      .status(500)
      .json(responseFormatter("Something went wrong.", undefined, err));
  }
}
