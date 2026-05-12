const { body } = require("express-validator");

const companyApprovalValidator = [
  body("isApproved").isBoolean().withMessage("Approval status must be true or false")
];

const userStatusValidator = [
  body("isActive").isBoolean().withMessage("Active status must be true or false")
];

module.exports = { companyApprovalValidator, userStatusValidator };
