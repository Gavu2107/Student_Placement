USE student_placement_portal;

INSERT INTO users (full_name, email, phone, password_hash, role, is_active, is_verified)
SELECT
  'TCS Recruiter',
  'hr.tcs@example.com',
  '9876500001',
  '$2a$10$PDUOflxyqypBKqKbviybleknVQKvDo5Ns7QWGRlFrWQJFbAJfiG6S',
  'company',
  TRUE,
  TRUE
WHERE NOT EXISTS (
  SELECT 1 FROM users WHERE email = 'hr.tcs@example.com'
);

INSERT INTO users (full_name, email, phone, password_hash, role, is_active, is_verified)
SELECT
  'Infosys Recruiter',
  'hr.infosys@example.com',
  '9876500002',
  '$2a$10$PDUOflxyqypBKqKbviybleknVQKvDo5Ns7QWGRlFrWQJFbAJfiG6S',
  'company',
  TRUE,
  TRUE
WHERE NOT EXISTS (
  SELECT 1 FROM users WHERE email = 'hr.infosys@example.com'
);

INSERT INTO users (full_name, email, phone, password_hash, role, is_active, is_verified)
SELECT
  'Wipro Recruiter',
  'hr.wipro@example.com',
  '9876500003',
  '$2a$10$PDUOflxyqypBKqKbviybleknVQKvDo5Ns7QWGRlFrWQJFbAJfiG6S',
  'company',
  TRUE,
  TRUE
WHERE NOT EXISTS (
  SELECT 1 FROM users WHERE email = 'hr.wipro@example.com'
);

INSERT INTO users (full_name, email, phone, password_hash, role, is_active, is_verified)
SELECT
  'Super Admin',
  'superadmin@college.edu',
  '9876500098',
  '$2a$10$PDUOflxyqypBKqKbviybleknVQKvDo5Ns7QWGRlFrWQJFbAJfiG6S',
  'super_admin',
  TRUE,
  TRUE
WHERE NOT EXISTS (
  SELECT 1 FROM users WHERE email = 'superadmin@college.edu'
);

INSERT INTO users (full_name, email, phone, password_hash, role, is_active, is_verified)
SELECT
  'Placement Admin',
  'admin@college.edu',
  '9876500099',
  '$2a$10$PDUOflxyqypBKqKbviybleknVQKvDo5Ns7QWGRlFrWQJFbAJfiG6S',
  'admin',
  TRUE,
  TRUE
WHERE NOT EXISTS (
  SELECT 1 FROM users WHERE email = 'admin@college.edu'
);

INSERT INTO admins (user_id, designation)
SELECT u.id, 'System Owner'
FROM users u
WHERE u.email = 'superadmin@college.edu'
  AND NOT EXISTS (
    SELECT 1 FROM admins a WHERE a.user_id = u.id
  );

INSERT INTO admins (user_id, designation)
SELECT u.id, 'Placement Head'
FROM users u
WHERE u.email = 'admin@college.edu'
  AND NOT EXISTS (
    SELECT 1 FROM admins a WHERE a.user_id = u.id
  );

INSERT INTO companies (
  user_id,
  company_name,
  website_url,
  industry,
  description,
  hr_name,
  hr_email,
  hr_phone,
  location,
  is_approved
)
SELECT
  u.id,
  'Tata Consultancy Services',
  'https://www.tcs.com',
  'IT Services',
  'Enterprise technology and consulting company hiring campus graduates.',
  'TCS Recruiter',
  'hr.tcs@example.com',
  '9876500001',
  'Bengaluru',
  TRUE
FROM users u
WHERE u.email = 'hr.tcs@example.com'
  AND NOT EXISTS (
    SELECT 1 FROM companies c WHERE c.user_id = u.id
  )
UNION ALL
SELECT
  u.id,
  'Infosys',
  'https://www.infosys.com',
  'Technology Consulting',
  'Global digital services company hiring software engineers.',
  'Infosys Recruiter',
  'hr.infosys@example.com',
  '9876500002',
  'Hyderabad',
  TRUE
FROM users u
WHERE u.email = 'hr.infosys@example.com'
  AND NOT EXISTS (
    SELECT 1 FROM companies c WHERE c.user_id = u.id
  )
UNION ALL
SELECT
  u.id,
  'Wipro',
  'https://www.wipro.com',
  'IT and Business Services',
  'Technology services and engineering company with campus openings.',
  'Wipro Recruiter',
  'hr.wipro@example.com',
  '9876500003',
  'Pune',
  TRUE
FROM users u
WHERE u.email = 'hr.wipro@example.com'
  AND NOT EXISTS (
    SELECT 1 FROM companies c WHERE c.user_id = u.id
  );

INSERT INTO jobs (
  company_id,
  title,
  job_type,
  location,
  mode,
  salary_package,
  stipend,
  description,
  responsibilities,
  eligibility_notes,
  min_cgpa,
  max_backlogs,
  allowed_departments,
  allowed_courses,
  graduation_year,
  application_deadline,
  openings,
  status,
  created_by
)
SELECT
  c.id,
  'Graduate Trainee Engineer',
  'fte',
  'Bengaluru',
  'hybrid',
  7.20,
  NULL,
  'Join the engineering team to build enterprise applications and internal platforms.',
  'Coding, debugging, testing, and collaborating with cross-functional teams.',
  'Strong problem solving and communication skills required.',
  6.50,
  0,
  JSON_ARRAY('CSE', 'IT', 'ECE'),
  JSON_ARRAY('B.Tech', 'MCA'),
  2026,
  '2026-06-30 23:59:59',
  25,
  'open',
  c.user_id
FROM companies c
WHERE c.company_name = 'Tata Consultancy Services'
  AND NOT EXISTS (
    SELECT 1
    FROM jobs j
    WHERE j.company_id = c.id
      AND j.title = 'Graduate Trainee Engineer'
      AND j.graduation_year = 2026
  )
UNION ALL
SELECT
  c.id,
  'Systems Engineer',
  'fte',
  'Hyderabad',
  'onsite',
  6.50,
  NULL,
  'Work on application development, maintenance, and quality engineering.',
  'Develop features, write test cases, and support deployment cycles.',
  'Basic DSA and OOP concepts expected.',
  6.00,
  1,
  JSON_ARRAY('CSE', 'IT', 'EEE', 'ECE'),
  JSON_ARRAY('B.Tech', 'BCA', 'MCA'),
  2026,
  '2026-06-25 23:59:59',
  40,
  'open',
  c.user_id
FROM companies c
WHERE c.company_name = 'Infosys'
  AND NOT EXISTS (
    SELECT 1
    FROM jobs j
    WHERE j.company_id = c.id
      AND j.title = 'Systems Engineer'
      AND j.graduation_year = 2026
  )
UNION ALL
SELECT
  c.id,
  'Project Engineer',
  'fte',
  'Pune',
  'hybrid',
  5.80,
  NULL,
  'Support software delivery for client-facing engineering programs.',
  'Implement modules, resolve defects, and contribute to sprint delivery.',
  'Open to students with good analytical skills and no active backlogs.',
  6.00,
  0,
  JSON_ARRAY('CSE', 'IT', 'ECE', 'ME'),
  JSON_ARRAY('B.Tech'),
  2026,
  '2026-07-05 23:59:59',
  30,
  'open',
  c.user_id
FROM companies c
WHERE c.company_name = 'Wipro'
  AND NOT EXISTS (
    SELECT 1
    FROM jobs j
    WHERE j.company_id = c.id
      AND j.title = 'Project Engineer'
      AND j.graduation_year = 2026
  );
