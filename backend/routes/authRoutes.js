const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const {
      username,
      phone,
      email,
      password,
      role,
    } = req.body;

    // check existing
    const [existing] = await pool.query(
      `SELECT * FROM users WHERE email=?`,
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    await pool.query(
      `INSERT INTO users
      (username, phone, email, password, role)
      VALUES (?, ?, ?, ?, ?)`,
      [
        username,
        phone,
        email,
        hashedPassword,
        role,
      ]
    );

    res.json({
      success: true,
      message:
        "User Registered Successfully",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Signup Failed",
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { emailOrPhone, password } = req.body;

    const [rows] = await pool.query(
      `SELECT * FROM users
       WHERE email = ? OR phone = ?`,
      [emailOrPhone, emailOrPhone]
    );

    if (rows.length === 0) {
      return res.status(400).json({
        message: "User Not Found",
      });
    }

    const user = rows[0];

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.json({
      message: "Login Successful",
      token,
      user,
    });
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;