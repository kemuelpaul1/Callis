ALTER TABLE `quiz` RENAME TO `quizzes`;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_quizzes` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`collection_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`created_at` text NOT NULL,
	`updated_at` text,
	`deleted_at` text,
	`sync_status` text DEFAULT 'created' NOT NULL,
	`last_synced_at` text,
	FOREIGN KEY (`collection_id`) REFERENCES `collection`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_quizzes`("id", "user_id", "collection_id", "title", "description", "created_at", "updated_at", "deleted_at", "sync_status", "last_synced_at") SELECT "id", "user_id", "collection_id", "title", "description", "created_at", "updated_at", "deleted_at", "sync_status", "last_synced_at" FROM `quizzes`;--> statement-breakpoint
DROP TABLE `quizzes`;--> statement-breakpoint
ALTER TABLE `__new_quizzes` RENAME TO `quizzes`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_multiple_choice_question` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`quiz_id` text NOT NULL,
	`question` text NOT NULL,
	`options` text NOT NULL,
	`correct_answer` text NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text,
	`deleted_at` text,
	`sync_status` text DEFAULT 'created' NOT NULL,
	`last_synced_at` text,
	FOREIGN KEY (`quiz_id`) REFERENCES `quizzes`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_multiple_choice_question`("id", "user_id", "quiz_id", "question", "options", "correct_answer", "created_at", "updated_at", "deleted_at", "sync_status", "last_synced_at") SELECT "id", "user_id", "quiz_id", "question", "options", "correct_answer", "created_at", "updated_at", "deleted_at", "sync_status", "last_synced_at" FROM `multiple_choice_question`;--> statement-breakpoint
DROP TABLE `multiple_choice_question`;--> statement-breakpoint
ALTER TABLE `__new_multiple_choice_question` RENAME TO `multiple_choice_question`;