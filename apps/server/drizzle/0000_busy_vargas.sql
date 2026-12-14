-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE "users_weight_tracker" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"password_hash" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text,
	"avatar_url" text,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "users_weight_tracker" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "entries_weight_tracker" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"date" date NOT NULL,
	"weight_kg" numeric(5, 2) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "entries_user_date_unique" UNIQUE("user_id","date")
);
--> statement-breakpoint
ALTER TABLE "entries_weight_tracker" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "user_sessions_weight_tracker" (
	"sid" varchar PRIMARY KEY NOT NULL,
	"sess" json NOT NULL,
	"expire" timestamp(6) NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user_sessions_weight_tracker" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "entries_weight_tracker" ADD CONSTRAINT "entries_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users_weight_tracker"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "entries_user_date_idx" ON "entries_weight_tracker" USING btree ("user_id" date_ops,"date" date_ops);--> statement-breakpoint
CREATE INDEX "IDX_session_expire" ON "user_sessions_weight_tracker" USING btree ("expire" timestamp_ops);
*/