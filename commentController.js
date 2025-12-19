const Comment = require("../models/Comment");

// Get comments for a book
exports.getCommentsByBook = async (req, res) => {
  try {
    const comments = await Comment.find({ book: req.params.bookId })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add comment
exports.addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      book: req.params.bookId,
      user: req.user.id,
      text: req.body.text,
    });

    const populated = await comment.populate("user", "name");
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
