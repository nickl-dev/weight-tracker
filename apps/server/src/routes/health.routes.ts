import { Router } from "express";
import { checkDatabaseConnection } from "../repositories/health.repository";

const router = Router();

router.get("/", async (req, res) => {
  try {
    await checkDatabaseConnection();
    res.status(200).json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("DB health check failed:", error);
    res.status(500).json({ status: "error", database: "unavailable" });
  }
});

export default router;
