const jobService = require("../services/job.service");
const { ApiResponse } = require("../utils/ApiResponse");

const listJobsController = async (req, res) => {
  const data = await jobService.listJobs();
  res.status(200).json(new ApiResponse("Jobs fetched successfully", data));
};

const getJobDetailsController = async (req, res) => {
  const data = await jobService.getJobDetails(Number(req.params.id));
  res.status(200).json(new ApiResponse("Job details fetched successfully", data));
};

module.exports = { listJobsController, getJobDetailsController };
