const express = require("express");
const router = express.Router();
const Rental = require("../models/Rental");
const Book = require("../models/Book");
const authMiddleware = require("../middleware/authMiddleware");

// Create rental request
router.post("/request", authMiddleware, async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (!book.available) return res.status(400).json({ message: "Book is already rented" });

    const rental = await Rental.create({ userId, bookId, status: "rented" });
    book.available = false;
    await book.save();

    res.json({ message: "Book rented successfully", rental });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Cancel rental
router.delete("/cancel/:id", authMiddleware, async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.id);
    if (!rental) return res.status(404).json({ message: "Rental not found" });
    if (rental.userId.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    const book = await Book.findById(rental.bookId);
    if (book) {
      book.available = true;
      await book.save();
    }

    rental.status = "returned";
    rental.returnedAt = new Date();
    await rental.save();

    res.json({ message: "Rental cancelled", rental });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get ONLY ACTIVE rentals (THIS IS THE FIX)
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const rentals = await Rental.find({
      userId: req.user.id,
      status: "rented"   // 🔑 ONLY CHANGE
    }).populate("bookId");

    res.json(rentals);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
