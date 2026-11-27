CREATE TABLE `families` (
	`id` int AUTO_INCREMENT NOT NULL,
	`inviteToken` varchar(120) NOT NULL,
	`familyName` varchar(180) NOT NULL,
	`status` enum('pending','confirmed','declined') NOT NULL DEFAULT 'pending',
	`guestNames` text,
	`respondedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `families_id` PRIMARY KEY(`id`),
	CONSTRAINT `families_inviteToken_unique` UNIQUE(`inviteToken`)
);
