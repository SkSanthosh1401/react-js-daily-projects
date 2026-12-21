const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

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
