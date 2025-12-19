const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  Price:{type:String},
  Year: { type: Number },
  isbn: { type: String },
  category: { type: String },
  available: { type: Boolean, default: true }
});

module.exports = mongoose.model("Book", bookSchema);
	