const express = require("express");
const { authenticate } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");
const { validateRequest } = require("../middleware/validate.middleware");
const { uploadResume } = require("../middleware/upload.middleware");
const { asyncHandler } = require("../utils/asyncHandler");
const { updateStudentProfileValidator } = require("../validators/student.validator");
const studentController = require("../controllers/student.controller");

const router = express.Router();

router.use(authenticate, authorize("student"));
router.get("/profile", asyncHandler(studentController.getProfileController));
router.put(
  "/profile",
  updateStudentProfileValidator,
  validateRequest,
  asyncHandler(studentController.updateProfileController)
);
router.post(
  "/resumes",
  uploadResume.single("resume"),
  asyncHandler(studentController.uploadResumeController)
);
router.get("/resumes", asyncHandler(studentController.listResumesController));
router.get("/jobs/eligible", asyncHandler(studentController.listEligibleJobsController));
router.post("/jobs/:jobId/apply", asyncHandler(studentController.applyToJobController));
router.get("/applications", asyncHandler(studentController.listApplicationsController));

module.exports = router;
