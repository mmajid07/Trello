import { reorder } from "../utils/reorder.js";

test("reorders items correctly", () => {
  const items = [{ id: 1 }, { id: 2 }, { id: 3 }];
  const result = reorder(items, 0, 2);
  expect(result[2].id).toBe(1);
});
