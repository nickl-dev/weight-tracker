import { Router } from "express";
import { eq, asc } from "drizzle-orm";
import { db } from "../db";
import { entries } from "../db/schema";
import { toPublicEntry } from "../utils/public";

const router = Router();

router.get("/", async (req, res) => {
  const { userId } = req.session;
  console.log({ route: "/api/entries", method: "GET", userId });
  if (!userId) return res.status(401).json({ error: "Not authorized" });

  const rows = await db
    .select()
    .from(entries)
    .where(eq(entries.userId, userId))
    .orderBy(asc(entries.date));

  console.log({ rows });

  res.status(200).json(rows.map((r) => toPublicEntry(r)));
});

router.post("/", async (req, res) => {
  const { userId } = req.session;
  const { weight, date } = req.body;
  console.log({ route: "/api/entries", method: "POST", userId });
  if (!userId) return res.status(401).json({ error: "Not authorized" });

  try {
    const [entry] = await db
      .insert(entries)
      .values({ userId, weightKg: weight, date })
      .returning({
        weight: entries.weightKg,
        date: entries.date
      });

    res.status(200).json(entry);
  } catch (error) {
    res.status(500).json({ error: "Server error occured" });
  }
});

export default router;
