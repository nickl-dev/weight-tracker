CREATE SCHEMA "weight_tracker_app";
--> statement-breakpoint
CREATE TABLE "weight_tracker_app"."entries_weight_tracker" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"date" date NOT NULL,
	"weight_kg" numeric(5, 2) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "entries_user_date_unique" UNIQUE("user_id","date")
);
--> statement-breakpoint
CREATE TABLE "weight_tracker_app"."users_weight_tracker" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"name" text,
	"avatar_url" text,
	"password_hash" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_weight_tracker_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "weight_tracker_app"."entries_weight_tracker" ADD CONSTRAINT "entries_weight_tracker_user_id_users_weight_tracker_id_fk" FOREIGN KEY ("user_id") REFERENCES "weight_tracker_app"."users_weight_tracker"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "entries_user_date_idx" ON "weight_tracker_app"."entries_weight_tracker" USING btree ("user_id","date" DESC NULLS LAST);