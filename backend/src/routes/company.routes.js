const express = require("express");
const { authenticate } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");
const { validateRequest } = require("../middleware/validate.middleware");
const { createJobValidator } = require("../validators/job.validator");
const { updateApplicationStatusValidator } = require("../validators/company.validator");
const { asyncHandler } = require("../utils/asyncHandler");
const companyController = require("../controllers/company.controller");

const router = express.Router();

router.use(authenticate, authorize("company"));
router.get("/profile", asyncHandler(companyController.getProfileController));
router.get("/dashboard", asyncHandler(companyController.getDashboardController));
router.post(
  "/jobs",
  createJobValidator,
  validateRequest,
  asyncHandler(companyController.createJobController)
);
router.patch(
  "/applications/:applicationId/status",
  updateApplicationStatusValidator,
  validateRequest,
  asyncHandler(companyController.updateApplicationStatusController)
);

module.exports = router;
