const express = require("express");

const db = require("../db");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

router.use(requireAuth);

router.post("/:listingId", async (req, res) => {
  try {
    const listingId = Number(req.params.listingId);
    const userId = req.session.userId;

    if (!Number.isInteger(listingId) || listingId <= 0) {
      return res.status(400).json({
        message: "Invalid listing ID",
      });
    }

    const result = await db.query(
      `INSERT INTO saved_listings (user_id, listing_id)
       VALUES ($1, $2)
       RETURNING id, user_id, listing_id, created_at`,
      [userId, listingId],
    );

    res.status(201).json({
      message: "Listing saved",
      savedListing: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        message: "You already saved this listing",
      });
    }

    if (error.code === "23503") {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    console.error(error);

    res.status(500).json({
      message: "Could not save listing",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const userId = req.session.userId;

    const result = await db.query(
      `SELECT
          listings.id,
          listings.title,
          listings.location,
          listings.price,
          saved_listings.created_at AS saved_at
       FROM saved_listings
       JOIN listings
         ON listings.id = saved_listings.listing_id
       WHERE saved_listings.user_id = $1
       ORDER BY saved_listings.created_at DESC`,
      [userId],
    );

    res.json({
      savedListings: result.rows,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Could not load saved listings",
    });
  }
});

module.exports = router;
