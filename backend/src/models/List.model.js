import mongoose from "mongoose";

const listSchema = new mongoose.Schema({
  boardId: mongoose.Schema.Types.ObjectId,
  name: String,
  order: Number,
});

export default mongoose.model("List", listSchema);
