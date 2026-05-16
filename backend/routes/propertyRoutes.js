const express = require("express");

const router = express.Router();

const multer = require("multer");

const path = require("path");

const pool = require("../config/db");


// IMAGE STORAGE

const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {

    cb(
      null,
      Date.now() +
        path.extname(file.originalname)
    );
  },
});

const upload = multer({
  storage,
});


// ADD PROPERTY

router.post(
  "/",
  upload.single("image"),

  async (req, res) => {

    try {

      const {
        listedBy,
        city,
        state,
        pincode,
        address,
        propertyType,
        bedrooms,
        bathrooms,
        rentPerNight,
        description,
        latitude,
        longitude,
      } = req.body;

      const image =
        req.file.filename;

      await pool.query(
        `
        INSERT INTO property
        (
          listedBy,
          city,
          state,
          pincode,
          address,
          propertyType,
          bedrooms,
          bathrooms,
          rentPerNight,
          description,
          image,
          latitude,
          longitude
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
        [
          listedBy,
          city,
          state,
          pincode,
          address,
          propertyType,
          bedrooms,
          bathrooms,
          rentPerNight,
          description,
          image,
          latitude,
          longitude,
        ]
      );

      res.json({
        message:
          "Property Added",
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({
        message:
          "Upload Failed",
      });
    }
  }
);


// GET PROPERTIES

router.get("/", async (req, res) => {

  try {

    const [rows] =
      await pool.query(
        "SELECT * FROM property ORDER BY id DESC"
      );

    res.json(rows);

  } catch (err) {

    console.log(err);
  }
});

// GET SINGLE PROPERTY

router.get("/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const [rows] = await pool.query(
      "SELECT * FROM property WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {

      return res.status(404).json({
        message: "Property Not Found",
      });
    }

    res.json(rows[0]);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;