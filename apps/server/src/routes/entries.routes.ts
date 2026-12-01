import { Router } from "express";
import { eq, asc } from "drizzle-orm";
import { db } from "../db";
import { entries } from "../db/schema";

const router = Router();

router.get("/", async (req, res) => {
  const { userId } = req.session;
  if (!userId) return res.status(401).json({ error: "Not authorized" });

  const rows = await db
    .select()
    .from(entries)
    .where(eq(entries.userId, userId))
    .orderBy(asc(entries.date));

  console.log({ rows });
});

export default router;
