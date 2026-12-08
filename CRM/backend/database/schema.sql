CREATE DATABASE IF NOT EXISTS smartrecruit_crm;

USE smartrecruit_crm;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin','employee') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    required_skills TEXT NOT NULL,
    priority INT DEFAULT 1,
    demand INT DEFAULT 1,
    deadline DATE,
    status VARCHAR(30) DEFAULT 'Open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(15),
    experience DECIMAL(4,1),
    education VARCHAR(150),
    skills TEXT,
    resume_path VARCHAR(255),
    status ENUM(
        'Applied',
        'Screening',
        'Interview',
        'Selected',
        'Rejected'
    ) DEFAULT 'Applied',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE resume_files (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    stored_filename VARCHAR(255) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    parsed BOOLEAN DEFAULT FALSE,

    FOREIGN KEY(candidate_id)
    REFERENCES candidates(id)
    ON DELETE CASCADE
);

CREATE TABLE applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL,
    job_id INT NOT NULL,

    ai_score DECIMAL(5,2),

    stage ENUM(
        'Applied',
        'Shortlisted',
        'Interview',
        'Selected',
        'Rejected'
    ) DEFAULT 'Applied',

    applied_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(candidate_id)
    REFERENCES candidates(id)
    ON DELETE CASCADE,

    FOREIGN KEY(job_id)
    REFERENCES jobs(id)
    ON DELETE CASCADE
);