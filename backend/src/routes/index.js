const express = require("express");
const authRoutes = require("./auth.routes");
const studentRoutes = require("./student.routes");
const companyRoutes = require("./company.routes");
const adminRoutes = require("./admin.routes");
const jobRoutes = require("./job.routes");

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({ success: true, message: "Placement portal API is healthy" });
});

router.use("/auth", authRoutes);
router.use("/students", studentRoutes);
router.use("/companies", companyRoutes);
router.use("/admin", adminRoutes);
router.use("/jobs", jobRoutes);

module.exports = router;
