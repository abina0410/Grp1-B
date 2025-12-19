const jwt = require("jsonwebtoken");
const User = require("../models/User");

const isAdminMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");
    if (!authHeader) return res.status(401).json({ message: "No token provided" });

    const token = authHeader.replace("Bearer ", "");
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "User not found" });

    if (!user.isAdmin) return res.status(403).json({ message: "Admin access required" });

    req.user = user;
    next();
  } catch (err) {
    console.error("isAdminMiddleware error:", err.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = isAdminMiddleware;