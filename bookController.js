const Book = require("../models/Book");

// Add a book
exports.addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all books
exports.allBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

// Get latest books
exports.getRandomBooks = async (req, res) => {
  try {
    const books = await Book.aggregate([{ $sample: { size: 20 } }]);
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update book status
exports.updateBookStatus = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ Search books by title or author
exports.searchBooks = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).json({ message: "Query missing" });

    const books = await Book.find({
      $or: [
        { title: { $regex: query, $options: "i" } },
        { author: { $regex: query, $options: "i" } },
      ],
    });

    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
