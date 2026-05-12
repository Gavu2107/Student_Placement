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

const listStudentsController = async (req, res) => {
  const data = await adminService.getStudents();
  res.status(200).json(new ApiResponse("Students fetched successfully", data));
};

const approveCompanyController = async (req, res) => {
  const data = await adminService.approveCompany(Number(req.params.companyId), req.body.isApproved);
  res.status(200).json(new ApiResponse("Company approval updated successfully", data));
};

const updateCompanyStatusController = async (req, res) => {
  const data = await adminService.updateCompanyStatus(Number(req.params.companyId), req.body.isActive);
  res.status(200).json(new ApiResponse("Company status updated successfully", data));
};

const updateStudentStatusController = async (req, res) => {
  const data = await adminService.updateStudentStatus(Number(req.params.studentId), req.body.isActive);
  res.status(200).json(new ApiResponse("Student status updated successfully", data));
};

module.exports = {
  getDashboardStatsController,
  listCompaniesController,
  listStudentsController,
  approveCompanyController,
  updateCompanyStatusController,
  updateStudentStatusController
};
