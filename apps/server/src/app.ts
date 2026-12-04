import { sessionMiddleware } from "./config/session";
import authRoutes from "./routes/auth.routes";
import cors from "cors";
import express from "express";
import healthRoutes from "./routes/health.routes";
import entriesRoutes from "./routes/entries.routes";
import profileRoutes from "./routes/profile.routes";

const app = express();
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
  })
);
app.use(express.json());
app.set("trust proxy", true);
app.use(sessionMiddleware);
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/entries", entriesRoutes);
app.use("/api/profile", profileRoutes);

export default app;
