// models/Transaction.js
import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  type: String, // income / expense
  date: Date,
});

export default mongoose.model("Transaction", transactionSchema);