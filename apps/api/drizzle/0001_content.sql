-- Konten halaman utama (satu baris JSON per section) dan catatan percobaan login API yang gagal.
CREATE TABLE IF NOT EXISTS `content` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL,
	`updated_at` text NOT NULL
);
CREATE TABLE IF NOT EXISTS `auth_failures` (
	`ip` text PRIMARY KEY NOT NULL,
	`count` integer NOT NULL DEFAULT 0,
	`until` integer NOT NULL DEFAULT 0,
	`updated_at` integer NOT NULL
);
