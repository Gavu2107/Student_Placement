const { body } = require("express-validator");

const loginValidator = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
];

const registerStudentValidator = [
  body("fullName").trim().notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("enrollmentNo").trim().notEmpty().withMessage("Enrollment number is required"),
  body("department").trim().notEmpty().withMessage("Department is required"),
  body("course").trim().notEmpty().withMessage("Course is required"),
  body("graduationYear").isInt({ min: 2020, max: 2100 }).withMessage("Graduation year is invalid"),
  body("cgpa").isFloat({ min: 0, max: 10 }).withMessage("CGPA must be between 0 and 10")
];

const registerCompanyValidator = [
  body("fullName").trim().notEmpty().withMessage("Contact person name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("companyName").trim().notEmpty().withMessage("Company name is required")
];

module.exports = {
  loginValidator,
  registerStudentValidator,
  registerCompanyValidator
};
