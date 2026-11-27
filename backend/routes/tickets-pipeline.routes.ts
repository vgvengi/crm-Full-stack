import { NextFunction, Request, Response, Router } from "express";
import db from "../config/db";
import { error } from "node:console";
const router = Router();

router.get(
  "/ticket-stages",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const [rows] = await db.query(
        `SELECT * FROM ticket_stages_array ORDER BY stage_position ASC`,
      );
      res.status(200).json(rows);
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
);

export default router;
