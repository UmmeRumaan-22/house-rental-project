const db = require("../config/db");

exports.addProperty = async (req, res) => {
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

    const image = req.file
      ? req.file.filename
      : "";

    await db.query(
      `INSERT INTO property(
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
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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

    res.status(201).json({
      message:
        "Property added successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

exports.getProperties = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM property ORDER BY id DESC"
    );

    res.json(rows);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getSingleProperty = async (
  req,
  res
) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM property WHERE id = ?",
      [req.params.id]
    );

    res.status(200).json(rows[0]);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};