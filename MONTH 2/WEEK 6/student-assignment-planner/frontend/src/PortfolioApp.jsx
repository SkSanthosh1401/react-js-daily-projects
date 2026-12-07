import { useEffect, useState } from "react";
import heroPhoto from "./assets/portfolio-real/hero-study-cinematic.jpg";
import plannerPhoto from "./assets/portfolio-real/planner-desk-cinematic.jpg";
import frontendPhoto from "./assets/portfolio-real/frontend-workstation-cinematic.jpg";
import backendPhoto from "./assets/portfolio-real/backend-datacenter-cinematic.jpg";
import databasePhoto from "./assets/portfolio-real/database-storage-cinematic.jpg";
import "./PortfolioApp.css";

const API_URL = "http://localhost:5000/api/assignments";

async function getAssignments() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not fetch assignments");
  }

  return response.json();
}

function getDateForInput(dateValue) {
  const date = new Date(dateValue);
  const timezoneOffset = date.getTimezoneOffset() * 60 * 1000;
  return new Date(date.getTime() - timezoneOffset).toISOString().slice(0, 10);
}

function getAssignmentImage(subject = "") {
  const normalizedSubject = subject.toLowerCase();

  if (
    normalizedSubject.includes("react") ||
    normalizedSubject.includes("frontend") ||
    normalizedSubject.includes("design")
  ) {
    return frontendPhoto;
  }

  if (
    normalizedSubject.includes("backend") ||
    normalizedSubject.includes("express") ||
    normalizedSubject.includes("api") ||
    normalizedSubject.includes("server")
  ) {
    return backendPhoto;
  }

  if (
    normalizedSubject.includes("database") ||
    normalizedSubject.includes("postgres") ||
    normalizedSubject.includes("sql")
  ) {
    return databasePhoto;
  }

  return plannerPhoto;
}

function PortfolioApp() {
  const [assignments, setAssignments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    description: "",
    due_date: "",
    status: "pending",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    async function loadAssignments() {
      try {
        const data = await getAssignments();
        setAssignments(data);
      } catch (loadError) {
        console.error("Failed to load assignments:", loadError);
        setError("Could not load assignments. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }

    loadAssignments();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function resetForm() {
    setFormData({
      title: "",
      subject: "",
      description: "",
      due_date: "",
      status: "pending",
    });
    setEditingId(null);
  }

  function handleEdit(assignment) {
    setEditingId(assignment.id);
    setFormData({
      title: assignment.title,
      subject: assignment.subject,
      description: assignment.description || "",
      due_date: getDateForInput(assignment.due_date),
      status: assignment.status,
    });
    setFormMessage("");
    setFormError("");

    document.querySelector(".form-panel")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleCancelEdit() {
    resetForm();
    setFormMessage("");
    setFormError("");
  }

  async function handleDelete(assignment) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${assignment.title}"?`,
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(assignment.id);
    setFormMessage("");
    setFormError("");

    try {
      const response = await fetch(`${API_URL}/${assignment.id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not delete assignment");
      }

      setAssignments(await getAssignments());

      if (editingId === assignment.id) {
        resetForm();
      }

      setFormMessage(data.message);
    } catch (deleteError) {
      console.error("Failed to delete assignment:", deleteError);
      setFormError(deleteError.message);
    } finally {
      setDeletingId(null);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setFormMessage("");
    setFormError("");

    const isEditing = editingId !== null;
    const requestUrl = isEditing ? `${API_URL}/${editingId}` : API_URL;

    try {
      const response = await fetch(requestUrl, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save assignment");
      }

      setAssignments(await getAssignments());
      resetForm();
      setFormMessage(data.message);
    } catch (saveError) {
      console.error("Failed to save assignment:", saveError);
      setFormError(saveError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <main className="state-page" aria-busy="true">
        <div className="loader" aria-hidden="true"></div>
        <h1>Loading your assignments</h1>
        <p>Connecting to the PostgreSQL database...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="state-page">
        <div className="state-icon error-icon" aria-hidden="true">
          !
        </div>
        <h1>Connection interrupted</h1>
        <p>{error}</p>
        <p className="state-hint">Make sure the Express server is running.</p>
      </main>
    );
  }

  const pendingCount = assignments.filter(
    (assignment) => assignment.status === "pending",
  ).length;
  const inProgressCount = assignments.filter(
    (assignment) => assignment.status === "in-progress",
  ).length;
  const completedCount = assignments.filter(
    (assignment) => assignment.status === "completed",
  ).length;

  return (
    <div className="app-shell">
      <header className="hero">
        <img
          className="hero-photo"
          src={heroPhoto}
          alt=""
          width="1440"
          height="810"
          fetchPriority="high"
        />
        <div className="hero-shade" aria-hidden="true"></div>

        <div className="topbar">
          <div className="brand">
            <span className="brand-mark">SA</span>
            <span>Assignment Planner</span>
          </div>
          <div className="connection-status">
            <span className="connection-dot" aria-hidden="true"></span>
            PostgreSQL connected
          </div>
        </div>

        <div className="hero-content">
          <div className="hero-copy-block">
            <p className="eyebrow">Full-stack productivity workspace</p>
            <h1>
              Plan smarter.
              <span> Deliver on time.</span>
            </h1>
            <p className="hero-copy">
              Organize coursework, track every deadline, and manage progress in
              one focused dashboard powered by React, Express, and PostgreSQL.
            </p>
            <div className="hero-tech" aria-label="Technology stack">
              <span>React</span>
              <span>Express</span>
              <span>PostgreSQL</span>
            </div>
          </div>

          <div className="summary-grid" aria-label="Assignment summary">
            <div className="summary-card">
              <span className="summary-number">{assignments.length}</span>
              <span className="summary-label">Total assignments</span>
            </div>
            <div className="summary-card">
              <span className="summary-number pending-number">
                {pendingCount}
              </span>
              <span className="summary-label">Pending</span>
            </div>
            <div className="summary-card">
              <span className="summary-number progress-number">
                {inProgressCount}
              </span>
              <span className="summary-label">In progress</span>
            </div>
            <div className="summary-card">
              <span className="summary-number complete-number">
                {completedCount}
              </span>
              <span className="summary-label">Completed</span>
            </div>
          </div>
        </div>
      </header>

      <div className="feedback-region" aria-live="polite">
        {formMessage && (
          <p className="toast success-toast" role="status">
            <span aria-hidden="true">OK</span>
            {formMessage}
          </p>
        )}
        {formError && (
          <p className="toast error-toast" role="alert">
            <span aria-hidden="true">!</span>
            {formError}
          </p>
        )}
      </div>

      <main className="content">
        <section className="form-panel">
          <div className="form-intro">
            <div className="form-photo-frame">
              <img
                src={plannerPhoto}
                alt=""
                width="1440"
                height="810"
                loading="eager"
                decoding="sync"
              />
              <div className="form-photo-shade" aria-hidden="true"></div>
            </div>
            <div className="form-intro-copy">
              <span className="mode-chip">
                {editingId ? `Editing assignment #${editingId}` : "New assignment"}
              </span>
              <p className="eyebrow dark-eyebrow">Plan the next milestone</p>
              <h2>{editingId ? "Update coursework" : "Add new coursework"}</h2>
              <p>
                Capture the subject, deadline, and progress status so nothing
                important slips through.
              </p>
            </div>
          </div>

          <form className="assignment-form" onSubmit={handleSubmit}>
            <label>
              Title
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Build the REST API"
                required
              />
            </label>

            <label>
              Subject
              <input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Backend Development"
                required
              />
            </label>

            <label className="full-field">
              Description
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add a short note about the expected work"
                rows="3"
              />
            </label>

            <label>
              Due date
              <input
                type="date"
                name="due_date"
                value={formData.due_date}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Status
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In progress</option>
                <option value="completed">Completed</option>
              </select>
            </label>

            <div className="form-actions full-field">
              <button
                className="submit-button"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? editingId
                    ? "Saving changes..."
                    : "Adding assignment..."
                  : editingId
                    ? "Save changes"
                    : "Add assignment"}
              </button>

              {editingId && (
                <button
                  className="cancel-button"
                  type="button"
                  onClick={handleCancelEdit}
                >
                  Cancel edit
                </button>
              )}
            </div>
          </form>
        </section>

        <div className="section-heading">
          <div>
            <p className="eyebrow dark-eyebrow">Assignment overview</p>
            <h2>Your coursework</h2>
            <p className="section-copy">
              Live records fetched from the PostgreSQL database.
            </p>
          </div>
          <span className="total-pill">{assignments.length} records</span>
        </div>

        {assignments.length === 0 ? (
          <div className="empty-state">
            <img
              src={plannerPhoto}
              alt=""
              width="1440"
              height="810"
              loading="eager"
              decoding="sync"
            />
            <div>
              <h3>No assignments found</h3>
              <p>The database is connected and ready for your first record.</p>
            </div>
          </div>
        ) : (
          <section className="assignment-grid" aria-label="Assignments">
            {assignments.map((assignment) => (
              <article className="assignment-card" key={assignment.id}>
                <div className="card-media">
                  <img
                    src={getAssignmentImage(assignment.subject)}
                    alt=""
                    width="1440"
                    height="810"
                    loading="eager"
                    decoding="sync"
                  />
                  <div className="card-media-shade" aria-hidden="true"></div>
                  <div className="card-media-meta">
                    <span className="subject-tag">{assignment.subject}</span>
                    <span className="assignment-id">#{assignment.id}</span>
                  </div>
                </div>

                <div className="card-body">
                  <h3>{assignment.title}</h3>
                  <p className="description">
                    {assignment.description || "No description provided."}
                  </p>

                  <div className="card-footer">
                    <div className="date-block">
                      <span className="meta-label">Due date</span>
                      <strong>
                        {new Date(assignment.due_date).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </strong>
                    </div>
                    <span className={`status-badge status-${assignment.status}`}>
                      <span className="status-dot" aria-hidden="true"></span>
                      {assignment.status.replace("-", " ")}
                    </span>
                  </div>

                  <div className="card-actions">
                    <button
                      className="edit-button"
                      type="button"
                      onClick={() => handleEdit(assignment)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-button"
                      type="button"
                      disabled={deletingId === assignment.id}
                      onClick={() => handleDelete(assignment)}
                    >
                      {deletingId === assignment.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">SA</span>
          <div>
            <strong>Student Assignment Planner</strong>
            <span>Full-stack CRUD portfolio project</span>
          </div>
        </div>
        <div className="footer-tech" aria-label="Built with">
          <span>React</span>
          <span>Express</span>
          <span>PostgreSQL</span>
        </div>
      </footer>
    </div>
  );
}

export default PortfolioApp;
