
const mongoose = require("mongoose");
const Application = require("../models/Application");

// Allowed application fields
const allowedFields = [
  "companyName",
  "jobRole",
  "location",
  "jobType",
  "jobUrl",
  "status",
  "appliedDate",
  "interviewDate",
  "notes"
];

// Validate MongoDB ID
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Validate URL
const isValidUrl = (value) => {
  if (!value) return true;

  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
};

// Validate dates
const validateDates = (appliedDate, interviewDate) => {
  if (appliedDate && isNaN(Date.parse(appliedDate))) {
    return "Invalid applied date.";
  }

  if (interviewDate && isNaN(Date.parse(interviewDate))) {
    return "Invalid interview date.";
  }

  if (appliedDate && interviewDate) {
    const applied = new Date(appliedDate);
    const interview = new Date(interviewDate);

    if (interview < applied) {
      return "Interview date cannot be earlier than applied date.";
    }
  }

  return null;
};

// CREATE: Add a new job application
const createApplication = async (req, res) => {
  try {
    const {
      companyName,
      jobRole,
      location,
      jobType,
      jobUrl,
      status,
      appliedDate,
      interviewDate,
      notes
    } = req.body;

    if (
      typeof companyName !== "string" ||
      !companyName.trim() ||
      typeof jobRole !== "string" ||
      !jobRole.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Company name and job role are required."
      });
    }

    if (jobUrl && !isValidUrl(jobUrl)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid HTTP or HTTPS job URL."
      });
    }

    const dateError = validateDates(appliedDate, interviewDate);

    if (dateError) {
      return res.status(400).json({
        success: false,
        message: dateError
      });
    }

    const application = await Application.create({
      user: req.user.id,
      companyName: companyName.trim(),
      jobRole: jobRole.trim(),
      location,
      jobType,
      jobUrl,
      status,
      appliedDate,
      interviewDate: interviewDate || null,
      notes
    });

    return res.status(201).json({
      success: true,
      message: "Job application added successfully.",
      application
    });

  } catch (error) {
    console.error("Create Application Error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create application."
    });
  }
};

// READ: Get all applications of logged-in user
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    console.error("Get Applications Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch applications."
    });
  }
};

// UPDATE: Update an existing application
const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update."
      });
    }

    if (
      ("companyName" in updates &&
        (typeof updates.companyName !== "string" ||
          !updates.companyName.trim())) ||
      ("jobRole" in updates &&
        (typeof updates.jobRole !== "string" ||
          !updates.jobRole.trim()))
    ) {
      return res.status(400).json({
        success: false,
        message: "Company name and job role cannot be empty."
      });
    }

    if ("jobUrl" in updates && !isValidUrl(updates.jobUrl)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid HTTP or HTTPS job URL."
      });
    }

    const dateError = validateDates(
      updates.appliedDate,
      updates.interviewDate
    );

    if (dateError) {
      return res.status(400).json({
        success: false,
        message: dateError
      });
    }

    if (updates.companyName) {
      updates.companyName = updates.companyName.trim();
    }

    if (updates.jobRole) {
      updates.jobRole = updates.jobRole.trim();
    }

    const application = await Application.findOneAndUpdate(
      {
        _id: id,
        user: req.user.id
      },
      updates,
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application updated successfully.",
      application
    });

  } catch (error) {
    console.error("Update Application Error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to update application."
    });
  }
};

// DELETE: Delete an existing application
const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    const application = await Application.findOneAndDelete({
      _id: id,
      user: req.user.id
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job application deleted successfully."
    });

  } catch (error) {
    console.error("Delete Application Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to delete application."
    });
  }
};

module.exports = {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication
};