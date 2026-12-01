CREATE TABLE `cards` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_email` text NOT NULL,
	`card_number` text NOT NULL,
	`expiry_date` text NOT NULL,
	`cvc` text NOT NULL,
	`created_at` text NOT NULL,
	`iban` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `cards_user_email_unique` ON `cards` (`user_email`);--> statement-breakpoint
CREATE TABLE `credit_applications` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`last_name` text NOT NULL,
	`birth_name` text,
	`first_name` text NOT NULL,
	`birth_date` text NOT NULL,
	`birth_place` text NOT NULL,
	`nationality` text NOT NULL,
	`id_document_type` text NOT NULL,
	`id_document_number` text NOT NULL,
	`id_document_expiry` text NOT NULL,
	`tax_id_number` text,
	`family_status` text NOT NULL,
	`dependents_count` integer DEFAULT 0 NOT NULL,
	`household_composition` integer DEFAULT 1 NOT NULL,
	`address` text NOT NULL,
	`postal_code` text NOT NULL,
	`city` text NOT NULL,
	`country` text NOT NULL,
	`mobile_phone` text NOT NULL,
	`landline_phone` text,
	`email` text NOT NULL,
	`housing_status` text NOT NULL,
	`housing_since` text NOT NULL,
	`rent_or_mortgage` real,
	`credit_type` text NOT NULL,
	`credit_purpose` text NOT NULL,
	`requested_amount` real NOT NULL,
	`desired_duration` integer NOT NULL,
	`max_monthly_payment` real,
	`linked_to_asset` integer DEFAULT false NOT NULL,
	`asset_description` text,
	`asset_cash_price` real,
	`professional_status` text NOT NULL,
	`profession` text NOT NULL,
	`employer` text,
	`employment_start_date` text,
	`contract_type` text,
	`contract_end_date` text,
	`household_incomes` text NOT NULL,
	`status` text DEFAULT 'Nouveau',
	`admin_notes` text,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `deposits` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_email` text NOT NULL,
	`amount` real NOT NULL,
	`type` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `loans` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_email` text NOT NULL,
	`type` text NOT NULL,
	`purchase_price` real,
	`loan_amount` real NOT NULL,
	`duration` integer NOT NULL,
	`interest_type` text NOT NULL,
	`monthly_payment` real NOT NULL,
	`status` text DEFAULT 'En attente',
	`reason` text NOT NULL,
	`contact_email` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `transfers` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_email` text NOT NULL,
	`beneficiary_name` text NOT NULL,
	`iban` text NOT NULL,
	`bic` text NOT NULL,
	`amount` real NOT NULL,
	`status` text DEFAULT 'En attente',
	`created_at` text NOT NULL
);
--> statement-breakpoint
ALTER TABLE `users` ADD `iban` text;--> statement-breakpoint
ALTER TABLE `users` ADD `balance` real DEFAULT 0;