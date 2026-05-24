const express = require("express");

const {
  addCrop,
  getCrops,
} = require("../controllers/cropController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Add Crop
router.post("/", protect, addCrop);

// Get Crops
router.get("/", getCrops);

module.exports = router;