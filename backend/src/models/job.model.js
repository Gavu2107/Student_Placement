const { pool } = require("../config/db");

const createJob = async (payload) => {
  const [result] = await pool.execute(
    `INSERT INTO jobs
    (company_id, title, job_type, location, mode, salary_package, stipend, description,
     responsibilities, eligibility_notes, min_cgpa, max_backlogs, allowed_departments,
     allowed_courses, graduation_year, application_deadline, openings, status, created_by)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'open', ?)`,
    [
      payload.companyId,
      payload.title,
      payload.jobType,
      payload.location || null,
      payload.mode || "onsite",
      payload.salaryPackage || null,
      payload.stipend || null,
      payload.description,
      payload.responsibilities || null,
      payload.eligibilityNotes || null,
      payload.minCgpa || 0,
      payload.maxBacklogs || 0,
      payload.allowedDepartments ? JSON.stringify(payload.allowedDepartments) : null,
      payload.allowedCourses ? JSON.stringify(payload.allowedCourses) : null,
      payload.graduationYear || null,
      payload.applicationDeadline,
      payload.openings || 1,
      payload.createdBy
    ]
  );

  return result.insertId;
};

const listOpenJobs = async () => {
  const [rows] = await pool.execute(
    `SELECT
      j.*,
      c.company_name,
      c.logo_url
    FROM jobs j
    INNER JOIN companies c ON c.id = j.company_id
    WHERE j.status = 'open'
    ORDER BY j.created_at DESC`
  );

  return rows;
};

const getJobById = async (jobId) => {
  const [rows] = await pool.execute(
    `SELECT
      j.*,
      c.company_name,
      c.description AS company_description,
      c.location AS company_location
    FROM jobs j
    INNER JOIN companies c ON c.id = j.company_id
    WHERE j.id = ?
    LIMIT 1`,
    [jobId]
  );

  return rows[0] || null;
};

const listJobsByCompanyId = async (companyId) => {
  const [rows] = await pool.execute(
    `SELECT
      j.*,
      COUNT(a.id) AS application_count
    FROM jobs j
    LEFT JOIN applications a ON a.job_id = j.id
    WHERE j.company_id = ?
    GROUP BY j.id
    ORDER BY j.created_at DESC`,
    [companyId]
  );

  return rows;
};

module.exports = {
  createJob,
  listOpenJobs,
  getJobById,
  listJobsByCompanyId
};
