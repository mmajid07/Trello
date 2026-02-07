import AuditLog from "../models/AuditLog.model.js";

export const getAuditLogs = async (req, res) => {
  const { page = 1, limit = 20 } = req.query;

  const logs = await AuditLog.find({ boardId: req.params.boardId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json(logs);
};
