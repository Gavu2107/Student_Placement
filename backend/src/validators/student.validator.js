const { body } = require("express-validator");

const updateStudentProfileValidator = [
  body("fullName").optional().trim().notEmpty(),
  body("cgpa").optional().isFloat({ min: 0, max: 10 }),
  body("backlogCount").optional().isInt({ min: 0 }),
  body("graduationYear").optional().isInt({ min: 2020, max: 2100 })
];

module.exports = { updateStudentProfileValidator };
