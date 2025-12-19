const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const isAdminMiddleware = require("../middleware/isAdminMiddleware");
const {
  getAllUsers,
  getAllBooks,
  addBook,
  updateBook,
  deleteBook,
  getAllRentals,
  returnRental,
} = require("../controllers/adminController");

// ✅ Protect all admin routes
router.use(authMiddleware);
router.use(isAdminMiddleware);

// USERS
router.get("/users", getAllUsers);

// BOOKS
router.get("/books", getAllBooks);
router.post("/books", addBook);
router.put("/books/:id", updateBook);
router.delete("/books/:id", deleteBook);

// RENTALS
router.get("/rentals", getAllRentals);
router.put("/rentals/return/:id", returnRental);

module.exports = router;