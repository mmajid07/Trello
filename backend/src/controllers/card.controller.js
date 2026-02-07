import Card from "../models/card.model.js";

export const createCard = async (req, res) => {
  const { listId, title, description, labels, dueDate, order } = req.body;

  const card = await Card.create({
    listId,
    title,
    description,
    labels: labels || [],
    dueDate,
    order,
    createdBy: req.user.id,
  });

  await auditLog({
    userId: req.user.id,
    action: "CREATE_CARD",
    entityType: "CARD",
    entityId: card._id,
  });

  res.status(201).json(card);
};
export const updateCard = async (req, res) => {
  const card = await Card.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  await auditLog({
    userId: req.user.id,
    action: "UPDATE_CARD",
    entityType: "CARD",
    entityId: card._id,
  });

  res.json(card);
};

export const deleteCard = async (req, res) => {
  const card = await Card.findByIdAndDelete(req.params.id);

  await auditLog({
    userId: req.user.id,
    action: "DELETE_CARD",
    entityType: "CARD",
    entityId: card._id,
  });

  res.json({ success: true });
};

export const reorderCard = async (req, res) => {
  const { cardId, fromListId, toListId, newOrder } = req.body;

  const card = await Card.findById(cardId);
  card.listId = toListId;
  card.order = newOrder;
  await card.save();

  await auditLog({
    userId: req.user.id,
    action: "MOVE_CARD",
    entityType: "CARD",
    entityId: cardId,
    meta: { fromListId, toListId },
  });

  res.json(card);
};

export const filterCards = async (req, res) => {
  const { label, from, to } = req.query;

  const query = {};
  if (label) query.labels = label;
  if (from || to) query.dueDate = {};
  if (from) query.dueDate.$gte = new Date(from);
  if (to) query.dueDate.$lte = new Date(to);

  const cards = await Card.find(query);
  res.json(cards);
};
