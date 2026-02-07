import express from "express";
import { auth } from "../middleware/auth.middleware.js";
import { getAuditLogs } from "../controllers/audit.controller.js";

const router = express.Router();
router.get("/:boardId", auth, getAuditLogs);
export default router;
