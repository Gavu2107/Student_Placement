CREATE DATABASE IF NOT EXISTS student_placement_portal;
USE student_placement_portal;

CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  phone VARCHAR(20) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('student','company','placement_officer','admin','super_admin') NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  is_verified BOOLEAN DEFAULT FALSE,
  last_login_at DATETIME NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE students (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL UNIQUE,
  enrollment_no VARCHAR(50) NOT NULL UNIQUE,
  department VARCHAR(100) NOT NULL,
  course VARCHAR(100) NOT NULL,
  graduation_year YEAR NOT NULL,
  cgpa DECIMAL(3,2) NOT NULL,
  tenth_percentage DECIMAL(5,2) NULL,
  twelfth_percentage DECIMAL(5,2) NULL,
  backlog_count INT DEFAULT 0,
  gender ENUM('male','female','other') NULL,
  dob DATE NULL,
  address TEXT NULL,
  city VARCHAR(80) NULL,
  state VARCHAR(80) NULL,
  linkedin_url VARCHAR(255) NULL,
  github_url VARCHAR(255) NULL,
  portfolio_url VARCHAR(255) NULL,
  profile_summary TEXT NULL,
  placement_status ENUM('unplaced','placed','higher_studies','not_interested') DEFAULT 'unplaced',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_students_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE admins (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL UNIQUE,
  designation VARCHAR(100) NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_admins_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE companies (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL UNIQUE,
  company_name VARCHAR(150) NOT NULL,
  website_url VARCHAR(255) NULL,
  industry VARCHAR(100) NULL,
  description TEXT NULL,
  hr_name VARCHAR(120) NULL,
  hr_email VARCHAR(120) NULL,
  hr_phone VARCHAR(20) NULL,
  address TEXT NULL,
  location VARCHAR(120) NULL,
  logo_url VARCHAR(255) NULL,
  is_approved BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_companies_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE placement_drives (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(150) NOT NULL,
  company_id BIGINT NOT NULL,
  drive_date DATETIME NOT NULL,
  registration_deadline DATETIME NOT NULL,
  venue VARCHAR(150) NULL,
  mode ENUM('online','offline','hybrid') DEFAULT 'offline',
  description TEXT NULL,
  status ENUM('draft','published','completed','cancelled') DEFAULT 'draft',
  created_by BIGINT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_drives_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
  CONSTRAINT fk_drives_creator FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE jobs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  company_id BIGINT NOT NULL,
  drive_id BIGINT NULL,
  title VARCHAR(150) NOT NULL,
  job_type ENUM('internship','fte','internship_plus_fte') NOT NULL,
  location VARCHAR(120) NULL,
  mode ENUM('onsite','remote','hybrid') DEFAULT 'onsite',
  salary_package DECIMAL(10,2) NULL,
  stipend DECIMAL(10,2) NULL,
  description TEXT NOT NULL,
  responsibilities TEXT NULL,
  eligibility_notes TEXT NULL,
  min_cgpa DECIMAL(3,2) DEFAULT 0,
  max_backlogs INT DEFAULT 0,
  allowed_departments JSON NULL,
  allowed_courses JSON NULL,
  graduation_year YEAR NULL,
  application_deadline DATETIME NOT NULL,
  openings INT DEFAULT 1,
  status ENUM('draft','open','closed','archived') DEFAULT 'draft',
  created_by BIGINT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_jobs_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
  CONSTRAINT fk_jobs_drive FOREIGN KEY (drive_id) REFERENCES placement_drives(id) ON DELETE SET NULL,
  CONSTRAINT fk_jobs_creator FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE resumes (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  student_id BIGINT NOT NULL,
  title VARCHAR(120) NOT NULL,
  file_url VARCHAR(255) NOT NULL,
  file_size_kb INT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_resumes_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE skills (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL UNIQUE,
  category VARCHAR(80) NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE student_skills (
  student_id BIGINT NOT NULL,
  skill_id BIGINT NOT NULL,
  proficiency ENUM('beginner','intermediate','advanced') DEFAULT 'intermediate',
  PRIMARY KEY (student_id, skill_id),
  CONSTRAINT fk_studentskills_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  CONSTRAINT fk_studentskills_skill FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

CREATE TABLE job_skills (
  job_id BIGINT NOT NULL,
  skill_id BIGINT NOT NULL,
  skill_type ENUM('required','preferred') DEFAULT 'required',
  PRIMARY KEY (job_id, skill_id),
  CONSTRAINT fk_jobskills_job FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
  CONSTRAINT fk_jobskills_skill FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

CREATE TABLE applications (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  job_id BIGINT NOT NULL,
  student_id BIGINT NOT NULL,
  resume_id BIGINT NULL,
  status ENUM('applied','under_review','shortlisted','rejected','interview_scheduled','selected','offer_released','joined') DEFAULT 'applied',
  match_score DECIMAL(5,2) NULL,
  applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_job_student (job_id, student_id),
  CONSTRAINT fk_applications_job FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
  CONSTRAINT fk_applications_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  CONSTRAINT fk_applications_resume FOREIGN KEY (resume_id) REFERENCES resumes(id) ON DELETE SET NULL
);

CREATE TABLE interviews (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  application_id BIGINT NOT NULL,
  round_name VARCHAR(100) NOT NULL,
  interview_date DATETIME NULL,
  mode ENUM('online','offline') DEFAULT 'online',
  location_or_link VARCHAR(255) NULL,
  interviewer_name VARCHAR(120) NULL,
  status ENUM('scheduled','completed','cleared','failed','rescheduled') DEFAULT 'scheduled',
  feedback TEXT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_interviews_application FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE
);

CREATE TABLE notifications (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  title VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  type ENUM('system','job','application','interview','drive') DEFAULT 'system',
  is_read BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE activity_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NULL,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50) NOT NULL,
  entity_id BIGINT NULL,
  meta JSON NULL,
  ip_address VARCHAR(45) NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_logs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE offers (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  application_id BIGINT NOT NULL UNIQUE,
  offered_ctc DECIMAL(10,2) NOT NULL,
  joining_date DATE NULL,
  offer_letter_url VARCHAR(255) NULL,
  offer_status ENUM('released','accepted','declined') DEFAULT 'released',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_offers_application FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE
);

CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_students_department_year ON students(department, graduation_year);
CREATE INDEX idx_students_cgpa ON students(cgpa);
CREATE INDEX idx_companies_approved ON companies(is_approved);
CREATE INDEX idx_drives_date_status ON placement_drives(drive_date, status);
CREATE INDEX idx_jobs_company_status ON jobs(company_id, status);
CREATE INDEX idx_jobs_deadline ON jobs(application_deadline);
CREATE INDEX idx_jobs_cgpa_backlogs ON jobs(min_cgpa, max_backlogs);
CREATE INDEX idx_resumes_student_active ON resumes(student_id, is_active);
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applications_student ON applications(student_id);
CREATE INDEX idx_applications_job ON applications(job_id);
CREATE INDEX idx_interviews_date_status ON interviews(interview_date, status);
CREATE INDEX idx_notifications_user_read ON notifications(user_id, is_read);
CREATE INDEX idx_logs_entity ON activity_logs(entity_type, entity_id);
CREATE INDEX idx_logs_user ON activity_logs(user_id);
