-- GCET College Website - MySQL Database Schema
CREATE DATABASE IF NOT EXISTS `college_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `college_db`;

CREATE TABLE IF NOT EXISTS `admissions` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `student_name` VARCHAR(100) NOT NULL,
    `roll_number` VARCHAR(30) NOT NULL,
    `email` VARCHAR(120) NOT NULL,
    `mobile` VARCHAR(15) NOT NULL,
    `course` VARCHAR(100) NOT NULL,
    `gender` VARCHAR(20) NOT NULL,
    `dob` DATE DEFAULT NULL,
    `address` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uniq_roll_number` (`roll_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
