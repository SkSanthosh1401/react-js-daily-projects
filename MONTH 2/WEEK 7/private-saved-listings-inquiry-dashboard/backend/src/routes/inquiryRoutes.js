const express = require("express");

const db = require("../db");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

router.use(requireAuth);

router.post("/", async (req, res) => {
  try {
    const { listingId, message } = req.body;
    const numericListingId = Number(listingId);
    const userId = req.session.userId;

    if (!Number.isInteger(numericListingId) || numericListingId <= 0) {
      return res.status(400).json({
        message: "Invalid listing ID",
      });
    }

    if (
      typeof message !== "string" ||
      message.trim().length < 10 ||
      message.trim().length > 500
    ) {
      return res.status(400).json({
        message: "Message must contain between 10 and 500 characters",
      });
    }

    const result = await db.query(
      `INSERT INTO inquiries (user_id, listing_id, message)
       VALUES ($1, $2, $3)
       RETURNING id, user_id, listing_id, message, created_at`,
      [userId, numericListingId, message.trim()],
    );

    res.status(201).json({
      message: "Inquiry sent",
      inquiry: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23503") {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    if (error.code === "23514") {
      return res.status(400).json({
        message: "Inquiry message is invalid",
      });
    }

    console.error(error);

    res.status(500).json({
      message: "Could not send inquiry",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const userId = req.session.userId;

    const result = await db.query(
      `SELECT
          inquiries.id,
          inquiries.message,
          inquiries.created_at,
          listings.id AS listing_id,
          listings.title,
          listings.location,
          listings.price
       FROM inquiries
       JOIN listings
         ON listings.id = inquiries.listing_id
       WHERE inquiries.user_id = $1
       ORDER BY inquiries.created_at DESC`,
      [userId],
    );

    res.json({
      inquiries: result.rows,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Could not load inquiries",
    });
  }
});

router.delete("/:inquiryId", async (req, res) => {
  try {
    const inquiryId = Number(req.params.inquiryId);
    const userId = req.session.userId;

    if (!Number.isInteger(inquiryId) || inquiryId <= 0) {
      return res.status(400).json({
        message: "Invalid inquiry ID",
      });
    }

    const result = await db.query(
      `SELECT id, user_id
       FROM inquiries
       WHERE id = $1`,
      [inquiryId],
    );

    const inquiry = result.rows[0];

    if (!inquiry) {
      return res.status(404).json({
        message: "Inquiry not found",
      });
    }

    if (inquiry.user_id !== userId) {
      return res.status(403).json({
        message: "You cannot delete another user's inquiry",
      });
    }

    await db.query(
      `DELETE FROM inquiries
       WHERE id = $1`,
      [inquiryId],
    );

    res.json({
      message: "Inquiry deleted",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Could not delete inquiry",
    });
  }
});

module.exports = router;
