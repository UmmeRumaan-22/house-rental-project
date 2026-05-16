const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/users", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT * FROM users"
  );

  res.json(rows);
});

router.get("/properties", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT * FROM property"
  );

  res.json(rows);
});

router.delete("/property/:id", async (req, res) => {
  await pool.query(
    "DELETE FROM property WHERE id=?",
    [req.params.id]
  );

  res.json({
    message: "Property Deleted",
  });
});

module.exports = router;