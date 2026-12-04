ALTER TABLE `daily_goals_data` ADD `elapsed` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `daily_goals_data` ADD `on_complete_end` integer DEFAULT false NOT NULL;