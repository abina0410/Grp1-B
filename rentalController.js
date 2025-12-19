const Rental = require("../models/Rental");
const Book = require("../models/Book");

/* ==============================
   REQUEST / RENT A BOOK
================================ */
const requestRental = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;

    // Find the book
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (!book.available) return res.status(400).json({ message: "Book is already rented" });

    // Create rental with correct fields
    const rental = await Rental.create({
      book: bookId,
      user: userId,
      status: "rented"
    });

    // Mark book as unavailable
    book.available = false;
    await book.save();

    res.status(201).json({
      message: "Book rented successfully",
      rental
    });
  } catch (err) {
    console.error("Request Rental Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ==============================
   CANCEL RENTAL
================================ */
const cancelRental = async (req, res) => {
  try {
    const rentalId = req.params.id;

    const rental = await Rental.findById(rentalId);
    if (!rental) return res.status(404).json({ message: "Rental not found" });

    // Authorization check
    if (!req.user || rental.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Restore book availability
    const book = await Book.findById(rental.book);
    if (book) {
      book.available = true;
      await book.save();
    }

    // Update rental status
    rental.status = "returned";
    rental.returnedAt = new Date();
    await rental.save();

    res.json({ message: "Rental cancelled successfully", rental });
  } catch (err) {
    console.error("Cancel Rental Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ==============================
   GET RENTALS FOR LOGGED-IN USER
================================ */
const getMyRentals = async (req, res) => {
  try {
    const rentals = await Rental.find({ user: req.user.id }).populate("book");
    res.json(rentals);
  } catch (err) {
    console.error("Get My Rentals Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  requestRental,
  cancelRental,
  getMyRentals
};