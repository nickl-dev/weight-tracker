import request from "supertest";
import { vi, test, expect } from "vitest";

vi.mock("../db", async () => {
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");
  const schema = await import("../db/schema.js");
  const db = drizzle(new PGlite(), { schema });
  await migrate(db, { migrationsFolder: "" });
  return { db };
});

vi.mock("../lib/supabase.ts", () => ({
  supabase: {
    storage: {
      from: () => ({
        upload: async () => ({ error: null }),
        getPublicUrl: () => ({ data: { publicUrl: "http://x/avatar" } }),
        list: async () => ({ data: [] }),
        remove: async () => ({})
      })
    }
  }
}));
