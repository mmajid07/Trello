import Board from "../models/Board.model.js";
import { auditLog } from "../utils/auditLogger.js";

export const createBoard = async (req, res) => {
  const board = await Board.create({
    name: req.body.name,
    ownerId: req.user.id,
    members: [{ userId: req.user.id, role: "OWNER" }],
  });

  await auditLog({
    boardId: board._id,
    userId: req.user.id,
    action: "CREATE_BOARD",
  });
  res.json(board);
};

export const inviteMember = async (req, res) => {
  await Board.findByIdAndUpdate(req.params.id, {
    $push: { members: { userId: null, role: "MEMBER", email: req.body.email } },
  });
  res.json({ message: "Invite sent" });
};
