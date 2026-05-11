const { body } = require("express-validator");

const updateCompanyProfileValidator = [
  body("companyName").optional().trim().notEmpty(),
  body("websiteUrl").optional().isURL().withMessage("Website URL must be valid")
];

const updateApplicationStatusValidator = [
  body("status")
    .isIn(["under_review", "shortlisted", "rejected", "interview_scheduled", "selected"])
    .withMessage("Invalid application status")
];

module.exports = { updateCompanyProfileValidator, updateApplicationStatusValidator };
