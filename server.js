const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// ✅ CORS setup for frontend
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ✅ JSON parser
app.use(express.json());

// ✅ Serve uploaded files
app.use("/uploads", express.static("uploads"));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

// ===== ROUTES =====

// Auth (signup/login)
app.use("/api/auth", require("./routes/authRoutes"));

// Books (public routes if needed)
app.use("/api/books", require("./routes/bookRoutes"));

app.use("/api/comments", require("./routes/commentRoutes"));
// User Profile
app.use("/api/profile", require("./routes/profileRoutes"));

// Rentals
app.use("/api/rentals", require("./routes/rentalRoutes"));

// Admin routes (protected by isAdminMiddleware)
app.use("/api/admin", require("./routes/adminRoutes"));

// ===== ERROR HANDLING =====
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Server Error", error: err.message });
});

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});