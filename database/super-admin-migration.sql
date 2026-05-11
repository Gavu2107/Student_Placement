USE student_placement_portal;

ALTER TABLE users
MODIFY COLUMN role ENUM('student','company','placement_officer','admin','super_admin') NOT NULL;
