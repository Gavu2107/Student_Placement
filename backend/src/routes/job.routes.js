const express = require("express");
const { asyncHandler } = require("../utils/asyncHandler");
const jobController = require("../controllers/job.controller");

const router = express.Router();

router.get("/", asyncHandler(jobController.listJobsController));
router.get("/:id", asyncHandler(jobController.getJobDetailsController));

module.exports = router;
