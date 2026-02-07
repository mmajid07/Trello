import express from "express";
import { auth } from "../middleware/auth.middleware.js";
import {
  createCard,
  updateCard,
  deleteCard,
  reorderCard,
  filterCards,
} from "../controllers/card.controller.js";

const router = express.Router();

router.post("/", auth, createCard);
router.put("/:id", auth, updateCard);
router.delete("/:id", auth, deleteCard);
router.post("/reorder", auth, reorderCard);
router.get("/filter", auth, filterCards);

export default router;
