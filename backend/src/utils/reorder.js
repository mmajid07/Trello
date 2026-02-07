export const reorder = (items, from, to) => {
  const updated = [...items];
  const [moved] = updated.splice(from, 1);
  updated.splice(to, 0, moved);
  return updated.map((item, index) => ({ ...item, order: index }));
};
