const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.post("/schedule", async (req, res) => {
  try {
    const {
      propertyId,
      userId,
      visitDate,
      visitTime,
    } = req.body;

    await pool.query(
      `INSERT INTO tours
      (
        propertyId,
        userId,
        visitDate,
        visitTime,
        status
      )
      VALUES (?, ?, ?, ?, ?)`,
      [
        propertyId,
        userId,
        visitDate,
        visitTime,
        "Pending",
      ]
    );

    res.json({
      message: "Tour Scheduled",
    });
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;