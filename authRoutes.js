const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/authMiddleware");

/* ===== SIGNUP ===== */
router.post("/signup", async (req, res) => {
  try {
    let { name, email, password, age, education, phoneNumber, place } = req.body;

    if (!name || !email || !password || !age || !education || !phoneNumber || !place) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: email.trim(),
      password: hashed,
      age: Number(age),
      education: education.trim(),
      phoneNumber: phoneNumber.trim(),
      place: place.trim(),
      isAdmin: false   // ✅ Ensure all signup users are non-admin
    });

    res.status(201).json({ message: "Signup successful", user });
  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ===== LOGIN ===== */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        education: user.education,
        phoneNumber: user.phoneNumber,
        place: user.place,
        isAdmin: user.isAdmin
      }
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ===== PROFILE ===== */
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    console.error("Profile Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ===== UPDATE PROFILE ===== */
router.put("/update", authMiddleware, async (req, res) => {
  try {
    let { name, email, age, education, phoneNumber, place } = req.body;
    if (age) age = Number(age);

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, age, education, phoneNumber, place },
      { new: true, runValidators: true }
    ).select("-password");

    res.json({ message: "Profile updated", user });
  } catch (err) {
    console.error("Update Profile Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;