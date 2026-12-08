USE smartrecruit_crm;

INSERT INTO users (full_name, email, password_hash, role)
VALUES
('Admin','admin@smartrecruit.com','admin123','admin'),
('Ravi Kumar','ravi@smartrecruit.com','ravi123','employee'),
('Kiran Rao','kiran@smartrecruit.com','kiran123','admin'),
('Anjali Verma','anjali@smartrecruit.com','anjali123','employee'),
('Vikram Singh','vikram@smartrecruit.com','vikram123','employee');

INSERT INTO jobss
(title, description, required_skills, priority, demand, deadline, status)
VALUES
(
    'Frontend Developer',
    'Develop modern web applications.',
    'React, JavaScript, HTML, CSS, Tailwind',
    5,
    5,
    '2026-09-30',
    'Open'
),
(
    'Backend Developer',
    'Develop and maintain backend APIs.',
    'Python, Flask, SQL, REST API',
    5,
    4,
    '2026-09-20',
    'Open'
),
(
    'AI/ML Engineer',
    'Build machine learning applications.',
    'Python, Machine Learning, NumPy, Pandas, Scikit-learn',
    4,
    5,
    '2026-10-15',
    'Open'
),
(
    'Data Analyst',
    'Analyze business and recruitment data.',
    'Python, SQL, Pandas, Excel, Power BI',
    3,
    3,
    '2026-09-15',
    'Open'
);

INSERT INTO candidates
(full_name,email,phone,experience,education,skills,resume_path,status)
VALUES
('Rahul Sharma',
'rahul@gmail.com',
'9876543210',
2.5,
'B.Tech CSE',
'Python, Flask, MySQL, React',
'uploads/resumes/rahul.pdf',
'Applied'),

('Meghana Rao',
'meghana@gmail.com',
'9000011112',
2.0,
'B.Tech IT',
'React, JavaScript, Tailwind CSS',
'uploads/resumes/meghana.pdf',
'Interview'),

('Sai Charan',
'saicharan@gmail.com',
'9000011113',
5.0,
'M.Tech AI',
'Python, TensorFlow, OpenCV, NLP',
'uploads/resumes/saicharan.pdf',
'Screening');

INSERT INTO resume_files
(candidate_id, original_filename, stored_filename, file_path, parsed)
VALUES
(1,
'Rahul_Resume.pdf',
'resume_1.pdf',
'uploads/resumes/resume_1.pdf',
FALSE),

(2,
'Meghana_Resume.pdf',
'resume_2.pdf',
'uploads/resumes/resume_2.pdf',
TRUE),

(3,
'SaiCharan_Resume.pdf',
'resume_3.pdf',
'uploads/resumes/resume_3.pdf',
FALSE);

INSERT INTO applications
(candidate_id, job_id, ai_score, stage)
VALUES
(1,1,92.50,'Shortlisted'),
(2,2,88.30,'Interview'),
(3,3,95.20,'Applied');