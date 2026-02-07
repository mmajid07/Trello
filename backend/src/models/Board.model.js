import mongoose from "mongoose";

const boardSchema = new mongoose.Schema({
  name: String,
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  members: [
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      role: { type: String, enum: ["OWNER", "MEMBER"] },
    },
  ],
});

export default mongoose.model("Board", boardSchema);
