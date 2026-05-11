USE student_placement_portal;

UPDATE users
SET password_hash = '$2a$10$PDUOflxyqypBKqKbviybleknVQKvDo5Ns7QWGRlFrWQJFbAJfiG6S'
WHERE email IN (
  'hr.tcs@example.com',
  'hr.infosys@example.com',
  'hr.wipro@example.com'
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
