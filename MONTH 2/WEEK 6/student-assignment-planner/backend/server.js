const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const PORT = 5000;

const VALID_STATUSES = ["pending", "in-progress", "completed"];

function isValidDate(dateValue) {
  if (typeof dateValue !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    return false;
  }

  const [year, month, day] = dateValue.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function getAssignmentValidationError({
  title,
  subject,
  description,
  due_date,
  status,
}) {
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof subject !== "string" ||
    !subject.trim()
  ) {
    return "Title and subject are required";
  }

  if (typeof description !== "string") {
    return "Description must be text";
  }

  if (!isValidDate(due_date)) {
    return "Due date must be a valid date";
  }

  if (!VALID_STATUSES.includes(status)) {
    return "Status must be pending, in-progress, or completed";
  }

  return null;
}

app.use(cors());
app.use(express.json());

app.get("/api/health", (request, response) => {
  response.json({
    status: "ok",
    message: "Student Assignment Planner API is running",
  });
});

app.get("/api/db-test", async (request, response) => {
  try {
    const result = await pool.query(
      "SELECT current_database() AS database_name",
    );

    response.json({
      status: "ok",
      database: result.rows[0].database_name,
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);

    response.status(500).json({
      status: "error",
      message: "Could not connect to the database",
    });
  }
});

app.get("/api/assignments", async (request, response) => {
  try {
    const result = await pool.query(`
        SELECT
          id,
          title,
          subject,
          description,
          due_date,
          status,
          created_at
        FROM assignments
        ORDER BY due_date ASC, id ASC
      `);

    response.json(result.rows);
  } catch (error) {
    console.error("Failed to fetch assignments:", error.message);

    response.status(500).json({
      message: "Could not fetch assignments",
    });
  }
});

app.get("/api/assignments/:id", async (request, response) => {
  const assignmentId = Number(request.params.id);

  if (!Number.isInteger(assignmentId) || assignmentId <= 0) {
    return response.status(400).json({
      message: "Assignment ID must be a positive number",
    });
  }

  try {
    const result = await pool.query(
      `
          SELECT
            id,
            title,
            subject,
            description,
            due_date,
            status,
            created_at
          FROM assignments
          WHERE id = $1
        `,
      [assignmentId],
    );

    if (result.rowCount === 0) {
      return response.status(404).json({
        message: "Assignment not found",
      });
    }

    response.json(result.rows[0]);
  } catch (error) {
    console.error("Failed to fetch assignment:", error.message);

    response.status(500).json({
      message: "Could not fetch the assignment",
    });
  }
});

app.post("/api/assignments", async (request, response) => {
  const {
    title,
    subject,
    description = "",
    due_date,
    status = "pending",
  } = request.body;

  const validationError = getAssignmentValidationError({
    title,
    subject,
    description,
    due_date,
    status,
  });

  if (validationError) {
    return response.status(400).json({
      message: validationError,
    });
  }

  try {
    const result = await pool.query(
      `
        INSERT INTO assignments (
          title,
          subject,
          description,
          due_date,
          status
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING
          id,
          title,
          subject,
          description,
          due_date,
          status,
          created_at
      `,
      [title.trim(), subject.trim(), description.trim(), due_date, status],
    );

    response.status(201).json({
      message: "Assignment created successfully",
      assignment: result.rows[0],
    });
  } catch (error) {
    console.error("Failed to create assignment:", error.message);

    response.status(500).json({
      message: "Could not create the assignment",
    });
  }
});

app.put("/api/assignments/:id", async (request, response) => {
  const assignmentId = Number(request.params.id);

  if (!Number.isInteger(assignmentId) || assignmentId <= 0) {
    return response.status(400).json({
      message: "Assignment ID must be a positive number",
    });
  }

  const {
    title,
    subject,
    description = "",
    due_date,
    status,
  } = request.body;

  const validationError = getAssignmentValidationError({
    title,
    subject,
    description,
    due_date,
    status,
  });

  if (validationError) {
    return response.status(400).json({
      message: validationError,
    });
  }

  try {
    const result = await pool.query(
      `
        UPDATE assignments
        SET
          title = $1,
          subject = $2,
          description = $3,
          due_date = $4,
          status = $5
        WHERE id = $6
        RETURNING
          id,
          title,
          subject,
          description,
          due_date,
          status,
          created_at
      `,
      [
        title.trim(),
        subject.trim(),
        description.trim(),
        due_date,
        status,
        assignmentId,
      ],
    );

    if (result.rowCount === 0) {
      return response.status(404).json({
        message: "Assignment not found",
      });
    }

    response.json({
      message: "Assignment updated successfully",
      assignment: result.rows[0],
    });
  } catch (error) {
    console.error("Failed to update assignment:", error.message);

    response.status(500).json({
      message: "Could not update the assignment",
    });
  }
});

app.delete("/api/assignments/:id", async (request, response) => {
  const assignmentId = Number(request.params.id);

  if (!Number.isInteger(assignmentId) || assignmentId <= 0) {
    return response.status(400).json({
      message: "Assignment ID must be a positive number",
    });
  }

  try {
    const result = await pool.query(
      `
        DELETE FROM assignments
        WHERE id = $1
        RETURNING id, title
      `,
      [assignmentId],
    );

    if (result.rowCount === 0) {
      return response.status(404).json({
        message: "Assignment not found",
      });
    }

    response.json({
      message: "Assignment deleted successfully",
      assignment: result.rows[0],
    });
  } catch (error) {
    console.error("Failed to delete assignment:", error.message);

    response.status(500).json({
      message: "Could not delete the assignment",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
