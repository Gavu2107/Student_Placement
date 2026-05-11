const { countDashboardStats } = require("../models/application.model");
const { listCompanies, updateCompanyApprovalStatus } = require("../models/company.model");
const { ApiError } = require("../utils/ApiError");

const getDashboardStats = async () => countDashboardStats();

const getCompanies = async () => listCompanies();

const approveCompany = async (companyId, isApproved) => {
  const companies = await listCompanies();
  const company = companies.find((item) => item.id === companyId);

  if (!company) {
    throw new ApiError(404, "Company not found");
  }

  await updateCompanyApprovalStatus(companyId, isApproved);
  return { companyId, isApproved };
};

module.exports = { getDashboardStats, getCompanies, approveCompany };
