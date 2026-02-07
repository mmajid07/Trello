import express from "express";
import { auth } from "../middleware/auth.middleware.js";
import { createBoard, inviteMember } from "../controllers/board.controller.js";

const router = express.Router();
router.post("/", auth, createBoard);
router.post("/:id/invite", auth, inviteMember);
export default router;
