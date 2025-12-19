const User = require("../models/User");
const Book = require("../models/Book");
const Rental = require("../models/Rental");

// ==============================
// USERS
// ==============================

// GET all users (for admin)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // exclude password
    res.json(users);
  } catch (err) {
    console.error("Get all users error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ==============================
// BOOKS
// ==============================

// GET all books with rental status
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    console.error("Get all books error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ADD new book
exports.addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    console.error("Add book error:", err);
    res.status(400).json({ message: err.message });
  }
};

// UPDATE book (including availability)
exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(book);
  } catch (err) {
    console.error("Update book error:", err);
    res.status(400).json({ message: err.message });
  }
};

// DELETE book
exports.deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    console.error("Delete book error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ==============================
// RENTALS
// ==============================

// GET all rentals with book & user info
exports.getAllRentals = async (req, res) => {
  try {
    const rentals = await Rental.find()
      .populate("bookId", "title author")
      .populate("userId", "name email");
    res.json(rentals);
  } catch (err) {
    console.error("Get all rentals error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// MARK rental as returned
exports.returnRental = async (req, res) => {
  try {
    const rentalId = req.params.id;

    const rental = await Rental.findById(rentalId);
    if (!rental) return res.status(404).json({ message: "Rental not found" });

    // Update rental status and return date
    rental.status = "returned";
    rental.returnedAt = new Date();
    await rental.save();

    // Make book available again
    await Book.findByIdAndUpdate(rental.bookId, { available: true });

    res.json({ message: "Rental marked as returned", rental });
  } catch (err) {
    console.error("Return rental error:", err);
    res.status(500).json({ message: "Server error" });
  }
};