import argon2 from "argon2";
import express, { Request, Response } from "express";
import { RowDataPacket } from "mysql2";
import db from "../config/db";
import {
  ACCESS_TOKEN_COOKIE,
  authenticate,
  createAccessToken,
} from "../middleware/authenticate";

type UserRow = RowDataPacket & {
  password_hash: string;
  user_email: string;
  user_name: string;
};

const router = express.Router();

router.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    res.status(400).json({
      success: false,
      message: "Email and password are required.",
    });
    return;
  }

  try {
    const [users] = await db.query<UserRow[]>(
      "SELECT user_name, user_email, password_hash FROM users WHERE user_email = ? LIMIT 1",
      [email.trim().toLowerCase()],
    );
    const user = users[0];

    if (!user || !(await argon2.verify(user.password_hash, password))) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
      return;
    }

    res.cookie(ACCESS_TOKEN_COOKIE, createAccessToken(user.user_email), {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    res.status(200).json({
      success: true,
      message: "Login successful.",
      user: {
        email: user.user_email,
        name: user.user_name,
      },
    });
  } catch (error) {
    console.error("Failed to log in user:", error);
    res.status(500).json({
      success: false,
      message: "Unable to log in. Please try again.",
    });
  }
});

router.post("/logout", (_req: Request, res: Response) => {
  res.clearCookie(ACCESS_TOKEN_COOKIE, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res.status(200).json({ success: true, message: "Logged out." });
});

router.get("/me", authenticate, async (req: Request, res: Response) => {
  const email = req.authenticatedUser?.email;

  if (!email) {
    res.status(401).json({
      success: false,
      message: "Authentication is required.",
    });
    return;
  }

  try {
    const [users] = await db.query<UserRow[]>(
      "SELECT user_name, user_email FROM users WHERE user_email = ? LIMIT 1",
      [email],
    );
    const user = users[0];

    if (!user) {
      res.status(401).json({
        success: false,
        message: "User account is no longer available.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      user: {
        email: user.user_email,
        name: user.user_name,
      },
    });
  } catch (error) {
    console.error("Failed to fetch authenticated user:", error);
    res.status(500).json({
      success: false,
      message: "Unable to fetch your account.",
    });
  }
});

export default router;
