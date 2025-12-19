const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");
const Rental = require("../models/Rental");

// Get profile with rental count
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    const rentalCount = await Rental.countDocuments({ userId: req.user.id, status: "rented" });

    res.json({ ...user._doc, rentedBooksCount: rentalCount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;