import { useEffect, useState } from "react";
import "./App.css";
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

function App() {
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
      } catch (error) {
        console.error("Failed to load assignments:", error);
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

      const latestAssignments = await getAssignments();
      setAssignments(latestAssignments);

      if (editingId === assignment.id) {
        resetForm();
      }

      setFormMessage(data.message);
    } catch (error) {
      console.error("Failed to delete assignment:", error);
      setFormError(error.message);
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

      const latestAssignments = await getAssignments();
      setAssignments(latestAssignments);

      resetForm();
      setFormMessage(data.message);
    } catch (error) {
      console.error("Failed to save assignment:", error);
      setFormError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <main className="state-page">
        <div className="loader" aria-hidden="true"></div>
        <h1>Loading your assignments</h1>
        <p>Connecting to the PostgreSQL database...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="state-page">
        <div className="state-icon error-icon">!</div>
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
        <nav className="topbar" aria-label="Project information">
          <div className="brand">
            <span className="brand-mark">SA</span>
            <span>Assignment Planner</span>
          </div>
          <div className="connection-status">
            <span className="connection-dot" aria-hidden="true"></span>
            PostgreSQL connected
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">Week 6 · Full-stack database project</p>
          <h1>
            Plan smarter. <span>Submit on time.</span>
          </h1>
          <p className="hero-copy">
            A clear view of every assignment, subject, deadline, and progress
            status—all powered by live PostgreSQL data.
          </p>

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

      <main className="content">
        <section className="form-panel">
          <div>
            <p className="eyebrow dark-eyebrow">Create assignment</p>
            <h2>{editingId ? "Edit coursework" : "Add new coursework"}</h2>
          </div>

          <form className="assignment-form" onSubmit={handleSubmit}>
            <label>
              Title
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Subject
              <input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </label>

            <label className="full-field">
              Description
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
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

            <button
              className="submit-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? editingId
                  ? "Saving..."
                  : "Adding..."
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

            {formMessage && (
              <p className="form-message success-message" role="status">
                {formMessage}
              </p>
            )}

            {formError && (
              <p className="form-message error-message" role="alert">
                {formError}
              </p>
            )}
          </form>
        </section>

        <div className="section-heading">
          <div>
            <p className="eyebrow dark-eyebrow">Assignment overview</p>
            <h2>Your coursework</h2>
          </div>
          <span className="total-pill">{assignments.length} records</span>
        </div>

        {assignments.length === 0 ? (
          <div className="empty-state">
            <div className="state-icon">✓</div>
            <h3>No assignments found</h3>
            <p>The database is connected, but it has no assignment records.</p>
          </div>
        ) : (
          <section className="assignment-grid" aria-label="Assignments">
            {assignments.map((assignment) => (
              <article className="assignment-card" key={assignment.id}>
                <div className="card-topline">
                  <span className="subject-tag">{assignment.subject}</span>
                  <span className="assignment-id">#{assignment.id}</span>
                </div>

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
              </article>
            ))}
          </section>
        )}
      </main>

      <footer>
        <p>Built with React · Express · PostgreSQL</p>
        <p>Week 6 database integration project</p>
      </footer>
    </div>
  );
}

export default App;
