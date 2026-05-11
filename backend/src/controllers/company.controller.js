const companyService = require("../services/company.service");
const { ApiResponse } = require("../utils/ApiResponse");

const getProfileController = async (req, res) => {
  const data = await companyService.getProfile(req.user.userId);
  res.status(200).json(new ApiResponse("Company profile fetched successfully", data));
};

const createJobController = async (req, res) => {
  const data = await companyService.createCompanyJob(req.user.userId, req.body);
  res.status(201).json(new ApiResponse("Job created successfully", data));
};

const getDashboardController = async (req, res) => {
  const data = await companyService.getDashboardData(req.user.userId);
  res.status(200).json(new ApiResponse("Company dashboard fetched successfully", data));
};

const updateApplicationStatusController = async (req, res) => {
  const data = await companyService.updateApplicationStatus(
    req.user.userId,
    Number(req.params.applicationId),
    req.body.status
  );
  res.status(200).json(new ApiResponse("Application status updated successfully", data));
};

module.exports = {
  getProfileController,
  createJobController,
  getDashboardController,
  updateApplicationStatusController
};
