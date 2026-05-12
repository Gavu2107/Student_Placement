const { createUser, findUserByEmail, findUserById, updateLastLogin } = require("../models/user.model");
const { createStudentProfile } = require("../models/student.model");
const { createCompanyProfile } = require("../models/company.model");
const { hashPassword, comparePassword } = require("../utils/password");
const { signToken } = require("../utils/jwt");
const { ApiError } = require("../utils/ApiError");

const registerStudent = async (payload) => {
  const existingUser = await findUserByEmail(payload.email);

  if (existingUser) {
    throw new ApiError(409, "Email is already registered");
  }

  const passwordHash = await hashPassword(payload.password);
  const userId = await createUser({
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    passwordHash,
    role: "student"
  });

  await createStudentProfile({
    userId,
    enrollmentNo: payload.enrollmentNo,
    department: payload.department,
    course: payload.course,
    graduationYear: payload.graduationYear,
    cgpa: payload.cgpa,
    backlogCount: payload.backlogCount
  });

  const user = await findUserById(userId);
  const token = signToken({ userId: user.id, role: user.role, email: user.email });

  return { token, user };
};

const registerCompany = async (payload) => {
  const existingUser = await findUserByEmail(payload.email);

  if (existingUser) {
    throw new ApiError(409, "Email is already registered");
  }

  const passwordHash = await hashPassword(payload.password);
  const userId = await createUser({
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    passwordHash,
    role: "company"
  });

  await createCompanyProfile({
    userId,
    companyName: payload.companyName,
    hrEmail: payload.hrEmail || payload.email,
    hrName: payload.fullName
  });

  const user = await findUserById(userId);
  const token = signToken({ userId: user.id, role: user.role, email: user.email });

  return { token, user };
};

const login = async ({ email, password }) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (!user.is_active) {
    throw new ApiError(403, "Your account has been blocked. Please contact the administrator.");
  }

  const passwordMatches = await comparePassword(password, user.password_hash);

  if (!passwordMatches) {
    throw new ApiError(401, "Invalid email or password");
  }

  await updateLastLogin(user.id);

  const token = signToken({ userId: user.id, role: user.role, email: user.email });
  const safeUser = await findUserById(user.id);

  return { token, user: safeUser };
};

module.exports = {
  registerStudent,
  registerCompany,
  login
};
