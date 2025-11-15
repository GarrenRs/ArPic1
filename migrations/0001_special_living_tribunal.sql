ALTER TABLE "paradoxes" ADD COLUMN "transformation_program" jsonb;--> statement-breakpoint
ALTER TABLE "user_progress" ADD COLUMN "start_date" timestamp;--> statement-breakpoint
ALTER TABLE "user_progress" ADD COLUMN "current_day" integer DEFAULT 1;--> statement-breakpoint
ALTER TABLE "user_progress" ADD COLUMN "current_phase" integer DEFAULT 1;--> statement-breakpoint
ALTER TABLE "user_progress" ADD COLUMN "completed_days" jsonb DEFAULT '{}'::jsonb;--> statement-breakpoint
ALTER TABLE "user_progress" ADD COLUMN "weekly_reflections" jsonb DEFAULT '{}'::jsonb;--> statement-breakpoint
ALTER TABLE "user_progress" ADD COLUMN "personal_analysis" jsonb;--> statement-breakpoint
ALTER TABLE "user_progress" ADD COLUMN "streak_days" integer DEFAULT 0;--> statement-breakpoint
ALTER TABLE "paradoxes" DROP COLUMN "transform_map";--> statement-breakpoint
ALTER TABLE "paradoxes" DROP COLUMN "view_count";--> statement-breakpoint
ALTER TABLE "user_progress" DROP COLUMN "completed_tasks";