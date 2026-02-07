import mongoose from "mongoose";

const auditSchema = new mongoose.Schema({
  boardId: mongoose.Schema.Types.ObjectId,
  userId: mongoose.Schema.Types.ObjectId,
  action: String,
  entityType: String,
  entityId: mongoose.Schema.Types.ObjectId,
  meta: Object,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("AuditLog", auditSchema);
