const express = require("express");

const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await db.query(
      `SELECT id, title, location, price, created_at
       FROM listings
       ORDER BY id`,
    );

    res.json({
      listings: result.rows,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Could not load listings",
    });
  }
});

module.exports = router;
