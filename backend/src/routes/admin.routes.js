const express = require("express");
const { authenticate } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");
const { asyncHandler } = require("../utils/asyncHandler");
const { validateRequest } = require("../middleware/validate.middleware");
const { companyApprovalValidator } = require("../validators/admin.validator");
const adminController = require("../controllers/admin.controller");

const router = express.Router();

router.use(authenticate, authorize("super_admin", "admin", "placement_officer"));
router.get("/dashboard/stats", asyncHandler(adminController.getDashboardStatsController));
router.get("/companies", asyncHandler(adminController.listCompaniesController));
router.patch(
  "/companies/:companyId/approval",
  authorize("super_admin", "admin"),
  companyApprovalValidator,
  validateRequest,
  asyncHandler(adminController.approveCompanyController)
);

module.exports = router;
