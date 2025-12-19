const express = require("express");
const router = express.Router();
const commentController = require("../controllers/commentController");
const authMiddleware = require("../middleware/authMiddleware");

// Get comments for a book
router.get("/:bookId", commentController.getCommentsByBook);

// Add comment (logged-in users only)
router.post("/:bookId", authMiddleware, commentController.addComment);

module.exports = router;
