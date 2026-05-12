const { pool } = require("../config/db");

const createStudentProfile = async (payload) => {
  const [result] = await pool.execute(
    `INSERT INTO students
    (user_id, enrollment_no, department, course, graduation_year, cgpa, backlog_count)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      payload.userId,
      payload.enrollmentNo,
      payload.department,
      payload.course,
      payload.graduationYear,
      payload.cgpa,
      payload.backlogCount || 0
    ]
  );

  return result.insertId;
};

const getStudentProfileByUserId = async (userId) => {
  const [rows] = await pool.execute(
    `SELECT
      s.*,
      u.full_name,
      u.email,
      u.phone,
      u.role
    FROM students s
    INNER JOIN users u ON u.id = s.user_id
    WHERE s.user_id = ?
    LIMIT 1`,
    [userId]
  );

  return rows[0] || null;
};

const updateStudentProfile = async (userId, updates) => {
  const fields = [];
  const values = [];

  Object.entries(updates).forEach(([key, value]) => {
    if (value !== undefined) {
      fields.push(`${key} = ?`);
      values.push(value);
    }
  });

  if (!fields.length) {
    return;
  }

  values.push(userId);

  await pool.execute(
    `UPDATE students s
     INNER JOIN users u ON u.id = s.user_id
     SET ${fields.join(", ")}
     WHERE s.user_id = ?`,
    values
  );
};

const createResume = async ({ studentId, title, fileUrl, fileSizeKb }) => {
  await pool.execute("UPDATE resumes SET is_active = FALSE WHERE student_id = ?", [studentId]);

  const [result] = await pool.execute(
    `INSERT INTO resumes (student_id, title, file_url, file_size_kb, is_active)
     VALUES (?, ?, ?, ?, TRUE)`,
    [studentId, title, fileUrl, fileSizeKb]
  );

  return result.insertId;
};

const getResumesByStudentId = async (studentId) => {
  const [rows] = await pool.execute(
    "SELECT * FROM resumes WHERE student_id = ? ORDER BY created_at DESC",
    [studentId]
  );
  return rows;
};

const listStudents = async () => {
  const [rows] = await pool.execute(
    `SELECT
      s.id,
      s.user_id,
      s.enrollment_no,
      s.department,
      s.course,
      s.graduation_year,
      s.cgpa,
      s.backlog_count,
      s.placement_status,
      s.created_at,
      u.full_name,
      u.email,
      u.phone,
      u.is_active,
      u.is_verified
    FROM students s
    INNER JOIN users u ON u.id = s.user_id
    ORDER BY s.created_at DESC`
  );

  return rows;
};

module.exports = {
  createStudentProfile,
  getStudentProfileByUserId,
  updateStudentProfile,
  createResume,
  getResumesByStudentId,
  listStudents
};
