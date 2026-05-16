const express = require("express");

const router = express.Router();

const pool = require("../config/db");


// ADD REVIEW
router.post("/", async (req, res) => {

  try {

    const {
      propertyId,
      userId,
      rating,
      review,
    } = req.body;

    await pool.query(
      `
      INSERT INTO reviews
      (propertyId, userId, rating, review)
      VALUES (?, ?, ?, ?)
      `,
      [
        propertyId,
        userId,
        rating,
        review,
      ]
    );

    res.json({
      success: true,
      message: "Review Added",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Review Failed",
    });
  }
});


// GET REVIEWS BY PROPERTY ID
router.get("/:propertyId", async (req, res) => {

  try {

    const [rows] = await pool.query(
      `
      SELECT reviews.*, users.username
      FROM reviews
      JOIN users
      ON reviews.userId = users.id
      WHERE reviews.propertyId = ?
      ORDER BY reviews.id DESC
      `,
      [req.params.propertyId]
    );

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Failed",
    });
  }
});

module.exports = router;