import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  schemaFilter: ["weight_tracker_app"],
  tablesFilter: [
    "users_weight_tracker",
    "user_sessions_weight_tracker",
    "entries_weight_tracker"
  ],
  dbCredentials: { url: process.env.DATABASE_URL! }
});
