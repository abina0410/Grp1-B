const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Signup - only for normal users (not admin)
exports.signup = async (req, res) => {
  try {
    // Ensure admin cannot sign up via this route
    if (req.body.isAdmin) req.body.isAdmin = false;

    const user = await User.create(req.body);
    res.status(201).json({ message: "User created successfully", user });
  } catch (err) {
    console.error("Signup Error:", err);
    res.status(400).json({ message: err.message });
  }
};

// Login - returns token and isAdmin flag
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid email or password" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Send token and user info (frontend can redirect based on isAdmin)
    res.json({
      token,
      userId: user._id,
      name: user.name,
      isAdmin: user.isAdmin,
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};