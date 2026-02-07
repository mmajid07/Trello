import mongoose from "mongoose";

const cardSchema = new mongoose.Schema({
  listId: mongoose.Schema.Types.ObjectId,
  title: String,
  description: String,
  labels: [String],
  dueDate: Date,
  order: Number,
  createdBy: mongoose.Schema.Types.ObjectId,
});

export default mongoose.model("Card", cardSchema);
