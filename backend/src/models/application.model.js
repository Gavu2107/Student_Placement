const { pool } = require("../config/db");

const createApplication = async ({ jobId, studentId, resumeId, matchScore = null }) => {
  const [result] = await pool.execute(
    `INSERT INTO applications (job_id, student_id, resume_id, match_score)
     VALUES (?, ?, ?, ?)`,
    [jobId, studentId, resumeId || null, matchScore]
  );

  return result.insertId;
};

const findApplicationByJobAndStudent = async (jobId, studentId) => {
  const [rows] = await pool.execute(
    `SELECT * FROM applications WHERE job_id = ? AND student_id = ? LIMIT 1`,
    [jobId, studentId]
  );
  return rows[0] || null;
};

const listApplicationsByStudentId = async (studentId) => {
  const [rows] = await pool.execute(
    `SELECT
      a.*,
      j.title AS job_title,
      c.company_name
    FROM applications a
    INNER JOIN jobs j ON j.id = a.job_id
    INNER JOIN companies c ON c.id = j.company_id
    WHERE a.student_id = ?
    ORDER BY a.applied_at DESC`,
    [studentId]
  );
  return rows;
};

const countDashboardStats = async () => {
  const [rows] = await pool.execute(
    `SELECT
      (SELECT COUNT(*) FROM students) AS totalStudents,
      (SELECT COUNT(*) FROM companies) AS totalCompanies,
      (SELECT COUNT(*) FROM companies WHERE is_approved = FALSE) AS pendingCompanies,
      (SELECT COUNT(*) FROM jobs) AS totalJobs,
      (SELECT COUNT(*) FROM applications) AS totalApplications`
  );
  return rows[0];
};

const listApplicationsByCompanyId = async (companyId) => {
  const [rows] = await pool.execute(
    `SELECT
      a.id,
      a.job_id,
      a.student_id,
      a.status,
      a.applied_at,
      j.title AS job_title,
      s.enrollment_no,
      s.department,
      s.course,
      s.graduation_year,
      s.cgpa,
      u.full_name AS student_name,
      u.email AS student_email,
      r.file_url AS resume_url
    FROM applications a
    INNER JOIN jobs j ON j.id = a.job_id
    INNER JOIN students s ON s.id = a.student_id
    INNER JOIN users u ON u.id = s.user_id
    LEFT JOIN resumes r ON r.id = a.resume_id
    WHERE j.company_id = ?
    ORDER BY a.applied_at DESC`,
    [companyId]
  );

  return rows;
};

const updateApplicationStatusByCompany = async (applicationId, companyId, status) => {
  const [result] = await pool.execute(
    `UPDATE applications a
     INNER JOIN jobs j ON j.id = a.job_id
     SET a.status = ?, a.updated_at = NOW()
     WHERE a.id = ? AND j.company_id = ?`,
    [status, applicationId, companyId]
  );

  return result.affectedRows;
};

module.exports = {
  createApplication,
  findApplicationByJobAndStudent,
  listApplicationsByStudentId,
  countDashboardStats,
  listApplicationsByCompanyId,
  updateApplicationStatusByCompany
};
