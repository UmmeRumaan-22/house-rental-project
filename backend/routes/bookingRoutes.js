const express = require("express");

const router = express.Router();

const pool = require("../config/db");

/* ADD BOOKING */

router.post("/", async (req, res) => {

  try {

    const {
      propertyId,
      userId,
      checkIn,
      checkOut,
      guests,
      totalAmount,
      paymentStatus,
    } = req.body;

    await pool.query(
      `
      INSERT INTO bookings
      (
        propertyId,
        userId,
        checkIn,
        checkOut,
        guests,
        totalAmount,
        paymentStatus
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        propertyId,
        userId,
        checkIn,
        checkOut,
        guests,
        totalAmount,
        paymentStatus,
      ]
    );

    res.json({
      message: "Booking Added",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Booking Failed",
    });
  }
});

/* GET USER BOOKINGS */

router.get("/user/:id", async (req, res) => {

  try {

    const userId = req.params.id;

    const [rows] = await pool.query(
      `
      SELECT bookings.*, property.*
      FROM bookings
      JOIN property
      ON bookings.propertyId = property.id
      WHERE bookings.userId = ?
      `,
      [userId]
    );

    res.json(rows);

  } catch (err) {

    console.log(err);

  }
});

module.exports = router;