const { getCompanyByUserId } = require("../models/company.model");
const { createJob, listJobsByCompanyId } = require("../models/job.model");
const {
  listApplicationsByCompanyId,
  updateApplicationStatusByCompany
} = require("../models/application.model");
const { ApiError } = require("../utils/ApiError");

const getProfile = async (userId) => {
  const company = await getCompanyByUserId(userId);

  if (!company) {
    throw new ApiError(404, "Company profile not found");
  }

  return company;
};

const createCompanyJob = async (userId, payload) => {
  const company = await getProfile(userId);

  if (!company.is_approved) {
    throw new ApiError(403, "Company approval is pending");
  }

  const jobId = await createJob({
    ...payload,
    companyId: company.id,
    createdBy: userId
  });

  return { jobId };
};

const getDashboardData = async (userId) => {
  const company = await getProfile(userId);
  const jobs = await listJobsByCompanyId(company.id);
  const applications = await listApplicationsByCompanyId(company.id);

  const stats = {
    totalJobs: jobs.length,
    totalApplications: applications.length,
    shortlistedCount: applications.filter((item) =>
      ["shortlisted", "interview_scheduled", "selected"].includes(item.status)
    ).length,
    pendingReviewCount: applications.filter((item) => item.status === "applied").length
  };

  return { company, stats, jobs, applications };
};

const updateApplicationStatus = async (userId, applicationId, status) => {
  const company = await getProfile(userId);
  const updatedRows = await updateApplicationStatusByCompany(applicationId, company.id, status);

  if (!updatedRows) {
    throw new ApiError(404, "Application not found for this company");
  }

  return { applicationId, status };
};

module.exports = {
  getProfile,
  createCompanyJob,
  getDashboardData,
  updateApplicationStatus
};
