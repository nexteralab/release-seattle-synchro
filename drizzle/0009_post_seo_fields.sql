ALTER TABLE `posts` ADD `og_image` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `posts` ADD `noindex` integer DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `posts` ADD `json_ld` text DEFAULT '' NOT NULL;