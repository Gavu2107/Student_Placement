const express = require("express");
const { authenticate } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");
const { asyncHandler } = require("../utils/asyncHandler");
const { validateRequest } = require("../middleware/validate.middleware");
const { companyApprovalValidator, userStatusValidator } = require("../validators/admin.validator");
const adminController = require("../controllers/admin.controller");

const router = express.Router();

router.use(authenticate, authorize("super_admin", "admin", "placement_officer"));
router.get("/dashboard/stats", asyncHandler(adminController.getDashboardStatsController));
router.get("/companies", asyncHandler(adminController.listCompaniesController));
router.get("/students", asyncHandler(adminController.listStudentsController));
router.patch(
  "/companies/:companyId/approval",
  authorize("super_admin", "admin"),
  companyApprovalValidator,
  validateRequest,
  asyncHandler(adminController.approveCompanyController)
);
router.patch(
  "/companies/:companyId/status",
  authorize("super_admin", "admin"),
  userStatusValidator,
  validateRequest,
  asyncHandler(adminController.updateCompanyStatusController)
);
router.patch(
  "/students/:studentId/status",
  authorize("super_admin", "admin"),
  userStatusValidator,
  validateRequest,
  asyncHandler(adminController.updateStudentStatusController)
);

module.exports = router;
