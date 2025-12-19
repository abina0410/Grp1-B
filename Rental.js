const mongoose = require("mongoose");

const rentalSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    status: { type: String, enum: ["pending", "rented", "returned"], default: "rented" },
    createdAt: { type: Date, default: Date.now },
    returnedAt: { type: Date } 
  },
  { timestamps: true }
);

module.exports = mongoose.model("Rental", rentalSchema);