const adminService = require("../services/admin.service");
const { ApiResponse } = require("../utils/ApiResponse");

const getDashboardStatsController = async (req, res) => {
  const data = await adminService.getDashboardStats();
  res.status(200).json(new ApiResponse("Dashboard stats fetched successfully", data));
};

const listCompaniesController = async (req, res) => {
  const data = await adminService.getCompanies();
  res.status(200).json(new ApiResponse("Companies fetched successfully", data));
};

const approveCompanyController = async (req, res) => {
  const data = await adminService.approveCompany(Number(req.params.companyId), req.body.isApproved);
  res.status(200).json(new ApiResponse("Company approval updated successfully", data));
};

module.exports = {
  getDashboardStatsController,
  listCompaniesController,
  approveCompanyController
};
