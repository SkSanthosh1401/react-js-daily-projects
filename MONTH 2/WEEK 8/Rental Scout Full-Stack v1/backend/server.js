const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./db");
const session = require("express-session");
const bcrypt = require("bcrypt");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 1000 * 60 * 60 * 24,
    },
  }),
);

function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  next();
}

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/api/db-health", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");

    res.status(200).json({
      status: "ok",
      databaseTime: result.rows[0].current_time,
    });
  } catch (error) {
    console.error("Database health check failed:", error.message);
    res.status(500).json({ status: "error" });
  }
});
app.post("/api/auth/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return res.status(400).json({
      message: "Name, email, and password are required",
    });
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();

  if (cleanName.length < 2 || cleanName.length > 100) {
    return res.status(400).json({
      message: "Name must contain between 2 and 100 characters",
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(cleanEmail)) {
    return res.status(400).json({
      message: "Enter a valid email address",
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      message: "Password must contain at least 8 characters",
    });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `
          INSERT INTO users (name, email, password_hash)
          VALUES ($1, $2, $3)
          RETURNING id, name, email, created_at
        `,
      [cleanName, cleanEmail, passwordHash],
    );

    res.status(201).json({
      message: "Account created successfully",
      user: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        message: "An account with this email already exists",
      });
    }

    console.error("Signup failed:", error.message);

    res.status(500).json({
      message: "Unable to create account",
    });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const cleanEmail = email.trim().toLowerCase();

  if (!cleanEmail || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  try {
    const result = await pool.query(
      `
          SELECT id, name, email, password_hash
          FROM users
          WHERE email = $1
        `,
      [cleanEmail],
    );

    if (result.rowCount === 0) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const user = result.rows[0];
    const passwordMatches = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    req.session.userId = user.id;

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login failed:", error.message);

    res.status(500).json({
      message: "Unable to log in",
    });
  }
});

app.get("/api/auth/me", requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `
          SELECT id, name, email, created_at
          FROM users
          WHERE id = $1
        `,
      [req.session.userId],
    );

    if (result.rowCount === 0) {
      req.session.destroy(() => {});

      return res.status(401).json({
        message: "User account no longer exists",
      });
    }

    res.status(200).json({
      user: result.rows[0],
    });
  } catch (error) {
    console.error("Current user request failed:", error.message);

    res.status(500).json({
      message: "Unable to get current user",
    });
  }
});

app.post("/api/auth/logout", requireAuth, (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      console.error("Logout failed:", error.message);

      return res.status(500).json({
        message: "Unable to log out",
      });
    }

    res.clearCookie("connect.sid", {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    res.status(200).json({
      message: "Logout successful",
    });
  });
});


app.get("/api/listings", async (req, res) => {
  const location = req.query.location?.trim() || "";
  const maxRentText = req.query.maxRent;
  const maxRent = maxRentText ? Number(maxRentText) : null;

  if (maxRentText && (!Number.isFinite(maxRent) || maxRent <= 0)) {
    return res.status(400).json({
      message: "Maximum rent must be a positive number",
    });
  }

  const conditions = [];
  const values = [];

  if (location) {
    values.push(`%${location}%`);
    conditions.push(`location ILIKE $${values.length}`);
  }

  if (maxRent !== null) {
    values.push(maxRent);
    conditions.push(`monthly_rent <= $${values.length}`);
  }

  let query = `
      SELECT
        id,
        title,
        description,
        location,
        monthly_rent,
        bedrooms,
        image_url,
        created_at
      FROM listings
    `;

  if (conditions.length > 0) {
    query += ` WHERE ${conditions.join(" AND ")}`;
  }

  query += " ORDER BY id";

  try {
    const result = await pool.query(query, values);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Failed to fetch listings:", error.message);

    res.status(500).json({
      message: "Unable to fetch listings",
    });
  }
});

app.get("/api/listings/:id", async (req, res) => {
  const listingId = Number(req.params.id);

  if (!Number.isInteger(listingId) || listingId <= 0) {
    return res.status(400).json({
      message: "Listing ID must be a positive integer",
    });
  }

  try {
    const result = await pool.query(
      `
          SELECT
            id,
            title,
            description,
            location,
            monthly_rent,
            bedrooms,
            image_url,
            created_at
          FROM listings
          WHERE id = $1
        `,
      [listingId],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Failed to fetch listing:", error.message);

    res.status(500).json({
      message: "Unable to fetch listing",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
