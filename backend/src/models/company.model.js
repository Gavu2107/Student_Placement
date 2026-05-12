const { pool } = require("../config/db");

const createCompanyProfile = async ({ userId, companyName, hrEmail, hrName }) => {
  const [result] = await pool.execute(
    `INSERT INTO companies (user_id, company_name, hr_email, hr_name)
     VALUES (?, ?, ?, ?)`,
    [userId, companyName, hrEmail || null, hrName || null]
  );

  return result.insertId;
};

const getCompanyByUserId = async (userId) => {
  const [rows] = await pool.execute(
    `SELECT c.*, u.full_name, u.email, u.phone
     FROM companies c
     INNER JOIN users u ON u.id = c.user_id
     WHERE c.user_id = ?
     LIMIT 1`,
    [userId]
  );

  return rows[0] || null;
};

const listCompanies = async () => {
  const [rows] = await pool.execute(
    `SELECT
      c.id,
      c.user_id,
      c.company_name,
      c.industry,
      c.location,
      c.is_approved,
      c.created_at,
      u.email,
      u.full_name,
      u.is_active,
      u.is_verified
    FROM companies c
    INNER JOIN users u ON u.id = c.user_id
    ORDER BY c.created_at DESC`
  );

  return rows;
};

const updateCompanyApprovalStatus = async (companyId, isApproved) => {
  await pool.execute("UPDATE companies SET is_approved = ? WHERE id = ?", [isApproved, companyId]);
};

module.exports = {
  createCompanyProfile,
  getCompanyByUserId,
  listCompanies,
  updateCompanyApprovalStatus
};
