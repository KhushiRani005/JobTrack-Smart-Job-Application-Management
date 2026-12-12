
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },

    jobRole: {
      type: String,
      required: [true, "Job role is required"],
      trim: true
    },

    location: {
      type: String,
      trim: true,
      default: "Not specified"
    },

    jobType: {
      type: String,
      enum: ["Full-time", "Internship", "Part-time", "Remote"],
      default: "Full-time"
    },

    jobUrl: {
      type: String,
      trim: true,
      default: ""
    },

    status: {
      type: String,
      enum: [
        "Applied",
        "Shortlisted",
        "Interview",
        "Selected",
        "Rejected"
      ],
      default: "Applied"
    },

    appliedDate: {
      type: Date,
      default: Date.now
    },

    interviewDate: {
      type: Date,
      default: null
    },

    notes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
