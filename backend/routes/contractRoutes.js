const express = require("express");

const {
  createContract,
  getContracts,
  acceptContract,
  rejectContract,
  deleteContract,
} = require("../controllers/contractController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Create Contract
router.post("/", protect, createContract);

// Get Contracts
router.get("/", getContracts);

// Accept Contract
router.put("/accept/:id", protect, acceptContract);

// Reject Contract
router.put("/reject/:id", protect, rejectContract);

router.delete("/:id", deleteContract);

module.exports = router;
