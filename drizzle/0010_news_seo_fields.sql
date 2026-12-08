ALTER TABLE `news` ADD `cover_alt` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `news` ADD `og_image` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `news` ADD `noindex` integer DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `news` ADD `json_ld` text DEFAULT '' NOT NULL;