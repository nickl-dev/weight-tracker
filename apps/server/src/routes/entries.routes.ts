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

  res.status(200).json(rows.map((r) => toPublicEntry(r)));
});

router.post("/", async (req, res) => {
  const { userId } = req.session;
  if (!userId) return res.status(401).json({ error: "Not authorized" });
  const { date, weightKg } = req.body;
  console.log({
    route: "/api/entries",
    method: "POST",
    userId,
    date,
    weightKg
  });

  try {
    const [entry] = await db
      .insert(entries)
      .values({ userId, weightKg, date })
      .returning({
        id: entries.id,
        userId: entries.userId,
        date: entries.date,
        weightKg: entries.weightKg,
        createdAt: entries.createdAt
      });

    res.status(200).json(toPublicEntry(entry));
  } catch (error) {
    if ((error as { cause?: { code?: string } })?.cause?.code === "23505") {
      return res
        .status(409)
        .json({ error: "An entry for this date already exists" });
    }
    return res.status(500).json({ error: "Server error occured" });
  }
});

router.delete("/", async (req, res) => {
  const { userId } = req.session;
  if (!userId) return res.status(401).json({ error: "Not authorized" });
  const { id } = req.body;
  console.log({
    route: "/api/entries",
    method: "DELETE",
    userId,
    id
  });

  try {
    const [deletedEntry] = await db
      .delete(entries)
      .where(eq(entries.id, id))
      .returning({ id: entries.id });

    res.status(200).json(deletedEntry.id);
  } catch (error) {
    return res.status(500).json({ error: "Server error occured" });
  }
});

export default router;
