CREATE TABLE `anime` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`posterUrl` varchar(512),
	`genres` text,
	`studio` varchar(255),
	`rating` decimal(3,2),
	`status` enum('ongoing','completed','upcoming') DEFAULT 'upcoming',
	`year` int,
	`totalEpisodes` int,
	`nextEpisodeDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `anime_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `chapters` (
	`id` int AUTO_INCREMENT NOT NULL,
	`mangaId` int NOT NULL,
	`chapterNumber` int NOT NULL,
	`title` varchar(255),
	`releaseDate` date,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `chapters_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `episodes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`animeId` int NOT NULL,
	`episodeNumber` int NOT NULL,
	`title` varchar(255),
	`description` text,
	`airDate` date,
	`nextEpisodeDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `episodes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `manga` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`posterUrl` varchar(512),
	`genres` text,
	`author` varchar(255),
	`rating` decimal(3,2),
	`status` enum('ongoing','completed','hiatus') DEFAULT 'ongoing',
	`totalChapters` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `manga_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `mangaPages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`chapterId` int NOT NULL,
	`pageNumber` int NOT NULL,
	`imageUrl` varchar(512) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `mangaPages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userReadingHistory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`mangaId` int NOT NULL,
	`lastReadChapter` int DEFAULT 0,
	`lastReadPage` int DEFAULT 0,
	`addedAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userReadingHistory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userWatchlist` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`animeId` int NOT NULL,
	`lastWatchedEpisode` int DEFAULT 0,
	`addedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `userWatchlist_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `videoSources` (
	`id` int AUTO_INCREMENT NOT NULL,
	`episodeId` int NOT NULL,
	`sourceName` enum('AniDUB','AniLibria','Crunchyroll') NOT NULL,
	`videoUrl` varchar(512) NOT NULL,
	`subtitleUrl` varchar(512),
	`language` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `videoSources_id` PRIMARY KEY(`id`)
);
