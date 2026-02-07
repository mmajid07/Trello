import AuditLog from "../models/AuditLog.model.js";

export const auditLog = async (data) => {
  await AuditLog.create(data);
};
