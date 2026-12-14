import {
  pgSchema,
  pgTable,
  uuid,
  date,
  numeric,
  timestamp,
  text,
  index,
  unique
} from "drizzle-orm/pg-core";

export const weightTrackerApp = pgSchema("weight_tracker_app");

export const users = weightTrackerApp.table("users_weight_tracker", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name"),
  avatarUrl: text("avatar_url"),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow()
});

export const entries = weightTrackerApp.table(
  "entries_weight_tracker",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    date: date("date").notNull(),
    weightKg: numeric("weight_kg", { precision: 5, scale: 2 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow()
  },
  (t) => [
    unique("entries_user_date_unique").on(t.userId, t.date),
    index("entries_user_date_idx").on(t.userId, t.date.desc())
  ]
);
