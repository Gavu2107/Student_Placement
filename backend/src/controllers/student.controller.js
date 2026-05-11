const studentService = require("../services/student.service");
const { ApiResponse } = require("../utils/ApiResponse");

const getProfileController = async (req, res) => {
  const data = await studentService.getProfile(req.user.userId);
  res.status(200).json(new ApiResponse("Student profile fetched successfully", data));
};

const updateProfileController = async (req, res) => {
  const data = await studentService.updateProfile(req.user.userId, req.body);
  res.status(200).json(new ApiResponse("Student profile updated successfully", data));
};

const uploadResumeController = async (req, res) => {
  const data = await studentService.uploadResume(req.user.userId, req.file);
  res.status(201).json(new ApiResponse("Resume uploaded successfully", data));
};

const listResumesController = async (req, res) => {
  const data = await studentService.listResumes(req.user.userId);
  res.status(200).json(new ApiResponse("Resumes fetched successfully", data));
};

const listEligibleJobsController = async (req, res) => {
  const data = await studentService.listEligibleJobs(req.user.userId);
  res.status(200).json(new ApiResponse("Eligible jobs fetched successfully", data));
};

const applyToJobController = async (req, res) => {
  const data = await studentService.applyToJob(
    req.user.userId,
    Number(req.params.jobId),
    req.body.resumeId
  );
  res.status(201).json(new ApiResponse("Application submitted successfully", data));
};

const listApplicationsController = async (req, res) => {
  const data = await studentService.listApplications(req.user.userId);
  res.status(200).json(new ApiResponse("Applications fetched successfully", data));
};

module.exports = {
  getProfileController,
  updateProfileController,
  uploadResumeController,
  listResumesController,
  listEligibleJobsController,
  applyToJobController,
  listApplicationsController
};
