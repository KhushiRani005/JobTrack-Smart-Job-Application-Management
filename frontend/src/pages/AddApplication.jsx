
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import API from "../services/api";

function AddApplication() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    jobRole: "",
    location: "",
    jobType: "Internship",
    jobUrl: "",
    status: "Applied",
    appliedDate: new Date().toISOString().split("T")[0],
    interviewDate: "",
    notes: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate required fields
    if (!formData.companyName.trim()) {
      setError("Please enter the company name.");
      return;
    }

    if (!formData.jobRole.trim()) {
      setError("Please enter the job role.");
      return;
    }

    // Validate job URL
    if (formData.jobUrl.trim()) {
      try {
        const url = new URL(formData.jobUrl.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          setError("Please enter a valid HTTP or HTTPS job URL.");
          return;
        }
      } catch {
        setError("Please enter a valid job application URL.");
        return;
      }
    }

    // Validate interview date
    if (
      formData.interviewDate &&
      formData.appliedDate &&
      formData.interviewDate < formData.appliedDate
    ) {
      setError("Interview date cannot be earlier than the applied date.");
      return;
    }

    try {
      setLoading(true);

      const applicationData = {
        ...formData,
        companyName: formData.companyName.trim(),
        jobRole: formData.jobRole.trim(),
        jobUrl: formData.jobUrl.trim()
      };

      await API.post("/applications", applicationData);

      alert("Application added successfully!");
      navigate("/dashboard");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to add application. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card" style={{ maxWidth: "600px" }}>

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          style={{
            background: "transparent",
            color: "#3978e8",
            boxShadow: "none",
            padding: "5px 0",
            margin: "0 0 20px",
            width: "auto"
          }}
        >
          <ArrowLeft size={16} style={{ verticalAlign: "middle" }} />
          {" "}Back to Dashboard
        </button>

        <h1>Add Application</h1>

        <p>Keep track of your next career opportunity.</p>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          <label>Company Name *</label>
          <input
            type="text"
            name="companyName"
            placeholder="e.g. Google"
            value={formData.companyName}
            onChange={handleChange}
            required
          />

          <label>Job Role *</label>
          <input
            type="text"
            name="jobRole"
            placeholder="e.g. Software Developer Intern"
            value={formData.jobRole}
            onChange={handleChange}
            required
          />

          <label>Location</label>
          <input
            type="text"
            name="location"
            placeholder="e.g. Jaipur / Remote"
            value={formData.location}
            onChange={handleChange}
          />

          <label>Job Type</label>
          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
          >
            <option value="Internship">Internship</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Remote">Remote</option>
          </select>

          <label>Application Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>

          <label>Applied Date</label>
          <input
            type="date"
            name="appliedDate"
            value={formData.appliedDate}
            onChange={handleChange}
          />

          <label>Interview Date</label>
          <input
            type="date"
            name="interviewDate"
            value={formData.interviewDate}
            onChange={handleChange}
          />

          <label>Job Application URL</label>
          <input
            type="url"
            name="jobUrl"
            placeholder="https://company.com/careers"
            value={formData.jobUrl}
            onChange={handleChange}
          />

          <label>Notes</label>
          <textarea
            name="notes"
            placeholder="Add interview details or other notes..."
            value={formData.notes}
            onChange={handleChange}
            rows="3"
            style={{
              width: "100%",
              padding: "14px",
              border: "1px solid #e2e9f2",
              borderRadius: "10px",
              background: "#f8faff",
              color: "#17243a",
              resize: "vertical"
            }}
          />

          <button type="submit" disabled={loading}>
            <Save size={16} style={{ verticalAlign: "middle" }} />
            {" "}
            {loading ? "Saving..." : "Save Application"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddApplication;
