const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");
const Book = require("../models/Book"); // also missing earlier

// ✅ Search books (MUST be before :id)
router.get("/search", bookController.searchBooks);

// Latest books
router.get("/latest", bookController.getRandomBooks);

// Get book by ID
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Optional routes
router.post("/add", bookController.addBook);
router.put("/status/:id", bookController.updateBookStatus);

module.exports = router;
