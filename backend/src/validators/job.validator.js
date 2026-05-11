const { body } = require("express-validator");

const createJobValidator = [
  body("title").trim().notEmpty().withMessage("Job title is required"),
  body("jobType").isIn(["internship", "fte", "internship_plus_fte"]).withMessage("Invalid job type"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("applicationDeadline").isISO8601().withMessage("Application deadline must be a valid date"),
  body("minCgpa").optional().isFloat({ min: 0, max: 10 }),
  body("maxBacklogs").optional().isInt({ min: 0 })
];

module.exports = { createJobValidator };
