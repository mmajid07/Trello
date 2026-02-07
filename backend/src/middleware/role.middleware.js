import Board from "../models/Board.model.js";

export const boardRole =
  (roles = []) =>
  async (req, res, next) => {
    const board = await Board.findById(req.params.boardId || req.body.boardId);

    const member = board.members.find(
      (m) => m.userId?.toString() === req.user.id,
    );

    if (!member || !roles.includes(member.role)) {
      return res.sendStatus(403);
    }

    next();
  };
