const { countDashboardStats } = require("../models/application.model");
const { listCompanies, updateCompanyApprovalStatus } = require("../models/company.model");
const { listStudents } = require("../models/student.model");
const { updateUserActiveStatus } = require("../models/user.model");
const { ApiError } = require("../utils/ApiError");

const getDashboardStats = async () => countDashboardStats();

const getCompanies = async () => listCompanies();

const getStudents = async () => listStudents();

const approveCompany = async (companyId, isApproved) => {
  const companies = await listCompanies();
  const company = companies.find((item) => item.id === companyId);

  if (!company) {
    throw new ApiError(404, "Company not found");
  }

  await updateCompanyApprovalStatus(companyId, isApproved);
  return { companyId, isApproved };
};

const updateCompanyStatus = async (companyId, isActive) => {
  const companies = await listCompanies();
  const company = companies.find((item) => item.id === companyId);

  if (!company) {
    throw new ApiError(404, "Company not found");
  }

  await updateUserActiveStatus(company.user_id, isActive);
  return { companyId, isActive };
};

const updateStudentStatus = async (studentId, isActive) => {
  const students = await listStudents();
  const student = students.find((item) => item.id === studentId);

  if (!student) {
    throw new ApiError(404, "Student not found");
  }

  await updateUserActiveStatus(student.user_id, isActive);
  return { studentId, isActive };
};

module.exports = {
  getDashboardStats,
  getCompanies,
  getStudents,
  approveCompany,
  updateCompanyStatus,
  updateStudentStatus
};
