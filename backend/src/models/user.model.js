const { pool } = require("../config/db");

const createUser = async ({ fullName, email, phone, passwordHash, role }) => {
  const [result] = await pool.execute(
    `INSERT INTO users (full_name, email, phone, password_hash, role)
     VALUES (?, ?, ?, ?, ?)`,
    [fullName, email, phone || null, passwordHash, role]
  );

  return result.insertId;
};

const findUserByEmail = async (email) => {
  const [rows] = await pool.execute("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
  return rows[0] || null;
};

const findUserById = async (id) => {
  const [rows] = await pool.execute(
    "SELECT id, full_name, email, phone, role, is_active, is_verified, created_at FROM users WHERE id = ? LIMIT 1",
    [id]
  );
  return rows[0] || null;
};

const updateUserActiveStatus = async (id, isActive) => {
  const [result] = await pool.execute("UPDATE users SET is_active = ? WHERE id = ?", [isActive, id]);
  return result.affectedRows;
};

const updateLastLogin = async (id) => {
  await pool.execute("UPDATE users SET last_login_at = NOW() WHERE id = ?", [id]);
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  updateUserActiveStatus,
  updateLastLogin
};
