
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Plus,
  Search,
  LogOut,
  Clock,
  CheckCircle,
  Users,
  TrendingUp,
  MapPin,
  Pencil,
  Trash2,
  X,
  Save
} from "lucide-react";

import API from "../services/api";
import Analytics from "../components/Analytics";

function Dashboard() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [editingApplication, setEditingApplication] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Load applications from backend
  const loadApplications = async () => {
    try {
      const response = await API.get("/applications");
      setApplications(response.data.applications || []);
    } catch (error) {
      console.error("Could not load applications:", error);
      setError("Unable to load applications. Please refresh.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    loadApplications();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Open edit form
  const handleEdit = (app) => {
    setEditingApplication(app._id);

    setEditForm({
      companyName: app.companyName || "",
      jobRole: app.jobRole || "",
      location: app.location || "",
      jobType: app.jobType || "Internship",
      jobUrl: app.jobUrl || "",
      status: app.status || "Applied",
      appliedDate: app.appliedDate
        ? new Date(app.appliedDate).toISOString().split("T")[0]
        : "",
      interviewDate: app.interviewDate
        ? new Date(app.interviewDate).toISOString().split("T")[0]
        : "",
      notes: app.notes || ""
    });

    setError("");
  };

  // Handle edit form changes
  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  // Save updated application
  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");

    if (!editForm.companyName.trim() || !editForm.jobRole.trim()) {
      setError("Company name and job role are required.");
      return;
    }

    try {
      setSaving(true);

      await API.put(
        `/applications/${editingApplication}`,
        editForm
      );

      setEditingApplication(null);
      await loadApplications();

      alert("Application updated successfully!");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update application."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete application
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/applications/${id}`);

      await loadApplications();

      alert("Application deleted successfully!");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to delete application."
      );
    }
  };

  // Search and status filters
  const statuses = [
    "All",
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected"
  ];

  const filteredApplications = applications.filter((app) => {
    const company = (app.companyName || "").toLowerCase();
    const role = (app.jobRole || "").toLowerCase();
    const searchText = search.toLowerCase();

    const matchesSearch =
      company.includes(searchText) ||
      role.includes(searchText);

    const matchesStatus =
      filter === "All" || app.status === filter;

    return matchesSearch && matchesStatus;
  });

  // Dashboard statistics
  const stats = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: BriefcaseBusiness
    },
    {
      title: "Applied",
      value: applications.filter(a => a.status === "Applied").length,
      icon: Clock
    },
    {
      title: "Shortlisted",
      value: applications.filter(a => a.status === "Shortlisted").length,
      icon: TrendingUp
    },
    {
      title: "Interviews",
      value: applications.filter(a => a.status === "Interview").length,
      icon: Users
    },
    {
      title: "Selected",
      value: applications.filter(a => a.status === "Selected").length,
      icon: CheckCircle
    }
  ];

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="sidebar-logo">
          JobTrack<span>.</span>
        </h2>

        <p className="sidebar-label">MENU</p>

        <div
          className="sidebar-link active"
          onClick={() => navigate("/dashboard")}
        >
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <div
          className="sidebar-link"
          onClick={() => {
            document.getElementById("applications")?.scrollIntoView({
              behavior: "smooth"
            });
          }}
        >
          <BriefcaseBusiness size={19} />
          My Applications
        </div>

        <button
          className="sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      {/* Main Dashboard */}
      <main className="dashboard-main">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Track your career journey in one place.</p>
          </div>

          <div className="user-profile">
            <div className="profile-avatar">
              {(user.name || "U").charAt(0).toUpperCase()}
            </div>
            <span>{user.name || "User"}</span>
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="welcome-banner">
          <div>
            <h2>Welcome back, {user.name || "there"}!</h2>
            <p>
              Keep moving forward. Your next opportunity is waiting.
            </p>
          </div>

          <TrendingUp size={42} />
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.title}>
                <div className="stat-icon">
                  <Icon size={22} />
                </div>

                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>
            );
          })}
        </section>

        {/* Analytics Chart */}
        <Analytics applications={applications} />

        {/* Applications Section */}
        <section
          className="applications-section"
          id="applications"
        >

          <div className="section-heading">
            <div>
              <h2>My Applications</h2>
              <p>Manage and monitor your job applications.</p>
            </div>

            <button
              className="add-button"
              onClick={() => navigate("/add-application")}
            >
              <Plus size={18} />
              Add Application
            </button>
          </div>

          {/* Search and Filter */}
          <div className="application-tools">
            <div className="search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search company or job role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {loading ? (
            <p className="empty-message">
              Loading applications...
            </p>
          ) : filteredApplications.length === 0 ? (
            <p className="empty-message">
              No applications found.
            </p>
          ) : (

            <div className="table-wrapper">
              <table className="applications-table">

                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Role</th>
                    <th>Location</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.map((app) => (
                    <tr key={app._id}>

                      <td>{app.companyName}</td>

                      <td>{app.jobRole}</td>

                      <td>
                        <MapPin size={14} />
                        {app.location || "Not specified"}
                      </td>

                      <td>
                        {app.appliedDate
                          ? new Date(app.appliedDate).toLocaleDateString()
                          : "Not specified"}
                      </td>

                      <td>
                        <span
                          className={`status-badge ${(app.status || "Applied").toLowerCase()}`}
                        >
                          {app.status}
                        </span>
                      </td>

                      {/* Edit and Delete buttons */}
                      <td>
                        <div className="action-buttons">

                          <button
                            className="action-button edit-action"
                            title="Edit application"
                            onClick={() => handleEdit(app)}
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            className="action-button delete-action"
                            title="Delete application"
                            onClick={() => handleDelete(app._id)}
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </section>

        {/* Edit Application Modal */}
        {editingApplication && (
          <div className="edit-overlay">

            <div className="edit-modal">

              <div className="edit-modal-header">
                <div>
                  <h2>Edit Application</h2>
                  <p>Update your job application details.</p>
                </div>

                <button
                  type="button"
                  className="close-modal"
                  onClick={() => setEditingApplication(null)}
                >
                  <X size={21} />
                </button>
              </div>

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <form onSubmit={handleUpdate}>

                <label>Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  value={editForm.companyName}
                  onChange={handleEditChange}
                  required
                />

                <label>Job Role *</label>
                <input
                  type="text"
                  name="jobRole"
                  value={editForm.jobRole}
                  onChange={handleEditChange}
                  required
                />

                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={editForm.location}
                  onChange={handleEditChange}
                />

                <label>Job Type</label>
                <select
                  name="jobType"
                  value={editForm.jobType}
                  onChange={handleEditChange}
                >
                  <option value="Internship">Internship</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Remote">Remote</option>
                </select>

                <label>Application Status</label>
                <select
                  name="status"
                  value={editForm.status}
                  onChange={handleEditChange}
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
                  value={editForm.appliedDate}
                  onChange={handleEditChange}
                />

                <label>Interview Date</label>
                <input
                  type="date"
                  name="interviewDate"
                  value={editForm.interviewDate}
                  onChange={handleEditChange}
                />

                <label>Job URL</label>
                <input
                  type="url"
                  name="jobUrl"
                  value={editForm.jobUrl}
                  onChange={handleEditChange}
                />

                <label>Notes</label>
                <textarea
                  name="notes"
                  rows="3"
                  value={editForm.notes}
                  onChange={handleEditChange}
                />

                <div className="modal-actions">

                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => setEditingApplication(null)}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="save-button"
                    disabled={saving}
                  >
                    <Save size={16} />
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                </div>

              </form>

            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default Dashboard;
