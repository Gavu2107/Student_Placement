const {
  getStudentProfileByUserId,
  updateStudentProfile,
  createResume,
  getResumesByStudentId
} = require("../models/student.model");
const { listOpenJobs, getJobById } = require("../models/job.model");
const {
  createApplication,
  findApplicationByJobAndStudent,
  listApplicationsByStudentId
} = require("../models/application.model");
const { ApiError } = require("../utils/ApiError");

const getProfile = async (userId) => {
  const profile = await getStudentProfileByUserId(userId);

  if (!profile) {
    throw new ApiError(404, "Student profile not found");
  }

  return profile;
};

const updateProfile = async (userId, payload) => {
  const userUpdates = {};
  const studentUpdates = {};

  if (payload.fullName) {
    userUpdates.full_name = payload.fullName;
  }

  if (payload.phone) {
    userUpdates.phone = payload.phone;
  }

  const studentFieldMap = {
    cgpa: "cgpa",
    backlogCount: "backlog_count",
    profileSummary: "profile_summary",
    linkedinUrl: "linkedin_url",
    githubUrl: "github_url",
    portfolioUrl: "portfolio_url",
    city: "city",
    state: "state",
    address: "address"
  };

  Object.entries(studentFieldMap).forEach(([inputKey, dbKey]) => {
    if (payload[inputKey] !== undefined) {
      studentUpdates[dbKey] = payload[inputKey];
    }
  });

  const { pool } = require("../config/db");
  if (Object.keys(userUpdates).length) {
    const clauses = Object.keys(userUpdates).map((key) => `${key} = ?`);
    await pool.execute(
      `UPDATE users SET ${clauses.join(", ")} WHERE id = ?`,
      [...Object.values(userUpdates), userId]
    );
  }

  await updateStudentProfile(userId, studentUpdates);
  return getProfile(userId);
};

const uploadResume = async (userId, file) => {
  const profile = await getProfile(userId);

  if (!file) {
    throw new ApiError(400, "Resume file is required");
  }

  const fileUrl = `/uploads/resumes/${file.filename}`;
  const resumeId = await createResume({
    studentId: profile.id,
    title: file.originalname,
    fileUrl,
    fileSizeKb: Math.round(file.size / 1024)
  });

  return { resumeId, fileUrl };
};

const listResumes = async (userId) => {
  const profile = await getProfile(userId);
  return getResumesByStudentId(profile.id);
};

const listEligibleJobs = async (userId) => {
  const profile = await getProfile(userId);
  const jobs = await listOpenJobs();

  return jobs.filter((job) => {
    const deptEligible =
      !job.allowed_departments ||
      JSON.parse(job.allowed_departments).includes(profile.department);
    const courseEligible =
      !job.allowed_courses ||
      JSON.parse(job.allowed_courses).includes(profile.course);
    const cgpaEligible = Number(profile.cgpa) >= Number(job.min_cgpa || 0);
    const backlogEligible = Number(profile.backlog_count) <= Number(job.max_backlogs || 0);
    const yearEligible =
      !job.graduation_year || Number(profile.graduation_year) === Number(job.graduation_year);

    return deptEligible && courseEligible && cgpaEligible && backlogEligible && yearEligible;
  });
};

const applyToJob = async (userId, jobId, resumeId) => {
  const profile = await getProfile(userId);
  const job = await getJobById(jobId);

  if (!job || job.status !== "open") {
    throw new ApiError(404, "Job not found or not open");
  }

  const existing = await findApplicationByJobAndStudent(jobId, profile.id);
  if (existing) {
    throw new ApiError(409, "You have already applied to this job");
  }

  const applicationId = await createApplication({
    jobId,
    studentId: profile.id,
    resumeId: resumeId || null
  });

  return { applicationId };
};

const listApplications = async (userId) => {
  const profile = await getProfile(userId);
  return listApplicationsByStudentId(profile.id);
};

module.exports = {
  getProfile,
  updateProfile,
  uploadResume,
  listResumes,
  listEligibleJobs,
  applyToJob,
  listApplications
};
