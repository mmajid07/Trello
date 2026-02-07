import express from "express";
import { auth } from "../middleware/auth.middleware.js";
import {
  createList,
  updateList,
  deleteList,
  reorderLists,
} from "../controllers/list.controller.js";

const router = express.Router();

router.post("/", auth, createList);
router.put("/:id", auth, updateList);
router.delete("/:id", auth, deleteList);
router.post("/reorder", auth, reorderLists);

export default router;
