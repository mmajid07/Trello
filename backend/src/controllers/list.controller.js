import List from "../models/List.model.js";
import { auditLog } from "../utils/auditLogger.js";

export const createList = async (req, res) => {
  const { boardId, name } = req.body;

  const count = await List.countDocuments({ boardId });
  const list = await List.create({ boardId, name, order: count });

  await auditLog({
    boardId,
    userId: req.user.id,
    action: "CREATE_LIST",
    entityType: "LIST",
    entityId: list._id,
  });

  res.json(list);
};

export const updateList = async (req, res) => {
  const list = await List.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  await auditLog({
    boardId: list.boardId,
    userId: req.user.id,
    action: "UPDATE_LIST",
    entityType: "LIST",
    entityId: list._id,
  });

  res.json(list);
};

export const deleteList = async (req, res) => {
  const list = await List.findByIdAndDelete(req.params.id);

  await auditLog({
    boardId: list.boardId,
    userId: req.user.id,
    action: "DELETE_LIST",
    entityType: "LIST",
    entityId: list._id,
  });

  res.json({ success: true });
};

export const reorderLists = async (req, res) => {
  const { boardId, orderedListIds } = req.body;

  await Promise.all(
    orderedListIds.map((id, index) =>
      List.findByIdAndUpdate(id, { order: index }),
    ),
  );

  await auditLog({
    boardId,
    userId: req.user.id,
    action: "REORDER_LISTS",
    entityType: "LIST",
  });

  res.json({ success: true });
};
