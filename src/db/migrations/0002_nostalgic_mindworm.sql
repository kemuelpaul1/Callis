ALTER TABLE `collection` ADD `sync_status` text DEFAULT 'created' NOT NULL;--> statement-breakpoint
ALTER TABLE `collection` ADD `last_synced_at` text;