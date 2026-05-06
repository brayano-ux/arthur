CREATE TABLE `articles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(300) NOT NULL,
	`slug` varchar(300) NOT NULL,
	`excerpt` text,
	`content` text NOT NULL,
	`imagePath` varchar(500),
	`category` varchar(100),
	`isPublished` boolean NOT NULL DEFAULT false,
	`isInternal` boolean NOT NULL DEFAULT false,
	`publishedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `articles_id` PRIMARY KEY(`id`),
	CONSTRAINT `articles_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `circulars` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(300) NOT NULL,
	`content` text NOT NULL,
	`documentPath` varchar(500),
	`issuedAt` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `circulars_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `contactMessages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`firstName` varchar(100) NOT NULL,
	`lastName` varchar(100) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20),
	`subject` varchar(200) NOT NULL,
	`message` text NOT NULL,
	`status` enum('new','read','responded') NOT NULL DEFAULT 'new',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `contactMessages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `preRegistrations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentFirstName` varchar(100) NOT NULL,
	`studentLastName` varchar(100) NOT NULL,
	`dateOfBirth` varchar(10) NOT NULL,
	`parentFirstName` varchar(100) NOT NULL,
	`parentLastName` varchar(100) NOT NULL,
	`parentEmail` varchar(320) NOT NULL,
	`parentPhone` varchar(20) NOT NULL,
	`cycle` enum('maternelle','primaire','secondaire') NOT NULL,
	`currentLevel` varchar(100),
	`birthCertificatePath` varchar(500),
	`schoolReportPath` varchar(500),
	`photoPath` varchar(500),
	`status` enum('pending','reviewed','accepted','rejected') NOT NULL DEFAULT 'pending',
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `preRegistrations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `schoolReports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentName` varchar(200) NOT NULL,
	`studentEmail` varchar(320) NOT NULL,
	`cycle` enum('maternelle','primaire','secondaire') NOT NULL,
	`level` varchar(100) NOT NULL,
	`term` varchar(50) NOT NULL,
	`academicYear` varchar(20) NOT NULL,
	`reportPath` varchar(500) NOT NULL,
	`uploadedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `schoolReports_id` PRIMARY KEY(`id`)
);
