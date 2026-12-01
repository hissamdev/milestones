ALTER TABLE `daily_goals_data` ADD `start_time` integer;--> statement-breakpoint
ALTER TABLE `daily_goals_data` ADD `early_stop` integer;--> statement-breakpoint
ALTER TABLE `daily_goals_data` ADD `projected_end` integer;--> statement-breakpoint
ALTER TABLE `daily_goals_data` ADD `target` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `daily_goals_data` ADD `text` text NOT NULL;--> statement-breakpoint
ALTER TABLE `daily_goals_data` DROP COLUMN `timestamp`;--> statement-breakpoint
ALTER TABLE `daily_goals_data` DROP COLUMN `is_goal_met`;