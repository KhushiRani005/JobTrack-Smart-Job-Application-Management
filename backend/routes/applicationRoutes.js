
const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication
} = require("../controllers/applicationController");

// All routes below require authentication
router.use(protect);

// Create application
router.post("/", createApplication);

// Get all applications
router.get("/", getApplications);

// Update application
router.put("/:id", updateApplication);

// Delete application
router.delete("/:id", deleteApplication);

module.exports = router;
