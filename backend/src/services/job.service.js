const { listOpenJobs, getJobById } = require("../models/job.model");
const { ApiError } = require("../utils/ApiError");

const listJobs = async () => listOpenJobs();

const getJobDetails = async (jobId) => {
  const job = await getJobById(jobId);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  return job;
};

module.exports = { listJobs, getJobDetails };
