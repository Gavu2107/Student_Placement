const express = require("express");
const { asyncHandler } = require("../utils/asyncHandler");
const { authLimiter } = require("../middleware/rateLimit.middleware");
const { validateRequest } = require("../middleware/validate.middleware");
const { authenticate } = require("../middleware/auth.middleware");
const {
  registerStudentValidator,
  registerCompanyValidator,
  loginValidator
} = require("../validators/auth.validator");
const {
  registerStudentController,
  registerCompanyController,
  loginController,
  meController
} = require("../controllers/auth.controller");

const router = express.Router();

router.post(
  "/register/student",
  authLimiter,
  registerStudentValidator,
  validateRequest,
  asyncHandler(registerStudentController)
);

router.post(
  "/register/company",
  authLimiter,
  registerCompanyValidator,
  validateRequest,
  asyncHandler(registerCompanyController)
);

router.post("/login", authLimiter, loginValidator, validateRequest, asyncHandler(loginController));
router.get("/me", authenticate, asyncHandler(meController));

module.exports = router;
