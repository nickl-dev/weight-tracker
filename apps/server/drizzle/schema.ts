import { pgTable, unique, uuid, text, timestamp, index, foreignKey, date, numeric, varchar, json } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const usersWeightTracker = pgTable("users_weight_tracker", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	email: text().notNull(),
	passwordHash: text("password_hash").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	name: text(),
	avatarUrl: text("avatar_url"),
}, (table) => [
	unique("users_email_unique").on(table.email),
]);

export const entriesWeightTracker = pgTable("entries_weight_tracker", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	date: date().notNull(),
	weightKg: numeric("weight_kg", { precision: 5, scale:  2 }).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("entries_user_date_idx").using("btree", table.userId.asc().nullsLast().op("date_ops"), table.date.desc().nullsLast().op("date_ops")),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [usersWeightTracker.id],
			name: "entries_user_id_users_id_fk"
		}).onDelete("cascade"),
	unique("entries_user_date_unique").on(table.userId, table.date),
]);

export const userSessionsWeightTracker = pgTable("user_sessions_weight_tracker", {
	sid: varchar().primaryKey().notNull(),
	sess: json().notNull(),
	expire: timestamp({ precision: 6, mode: 'string' }).notNull(),
}, (table) => [
	index("IDX_session_expire").using("btree", table.expire.asc().nullsLast().op("timestamp_ops")),
]);
