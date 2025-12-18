DROP DATABASE IF EXISTS christmas_movies;
CREATE DATABASE christmas_movies;
USE christmas_movies;

-- producer
CREATE TABLE producer (
    producer_id SMALLINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(60) NOT NULL UNIQUE
);

-- director
CREATE TABLE director (
    director_id SMALLINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(60) NOT NULL
);

-- streaming_platform
CREATE TABLE streaming_platform (
    platform_id SMALLINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

-- actor
CREATE TABLE actor (
    actor_id MEDIUMINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(30) NOT NULL,
    last_name VARCHAR(30) NOT NULL,
    UNIQUE KEY uq_name (first_name, last_name)
);

-- program
CREATE TABLE program (
    program_id TINYINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL UNIQUE,
    yr_released YEAR NOT NULL,
    runtime TIME NOT NULL,
    producer_id SMALLINT UNSIGNED NOT NULL,
    format ENUM('Live-Action','Animated','Stop-Motion') NOT NULL,
    program_rating VARCHAR(10) NOT NULL,
    rating DECIMAL(3,1) NOT NULL,
    img_url TEXT NOT NULL,
    description TEXT NOT NULL,
    FOREIGN KEY (producer_id) REFERENCES producer(producer_id)
);

-- director_to_program
CREATE TABLE director_to_program (
    program_id TINYINT UNSIGNED NOT NULL,
    director_id SMALLINT UNSIGNED NOT NULL,
    PRIMARY KEY (program_id, director_id),
    FOREIGN KEY (program_id) REFERENCES program(program_id),
    FOREIGN KEY (director_id) REFERENCES director(director_id)
);

-- actor_to_program
CREATE TABLE actor_to_program (
    program_id TINYINT UNSIGNED NOT NULL,
    actor_id MEDIUMINT UNSIGNED NOT NULL,
    PRIMARY KEY (program_id, actor_id),
    FOREIGN KEY (program_id) REFERENCES program(program_id)
);

-- program_to_streaming
CREATE TABLE program_to_streaming (
    program_id TINYINT UNSIGNED NOT NULL,
    platform_id SMALLINT UNSIGNED NOT NULL,
    PRIMARY KEY (program_id, platform_id),
    FOREIGN KEY (program_id) REFERENCES program(program_id),
    FOREIGN KEY (platform_id) REFERENCES streaming_platform(platform_id)
);