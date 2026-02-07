import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const createCard = createAsyncThunk(
  "cards/create",
  api.post.bind(null, "/cards"),
);
export const moveCard = createAsyncThunk(
  "cards/move",
  api.post.bind(null, "/cards/reorder"),
);
export const filterCards = createAsyncThunk("cards/filter", async (params) => {
  const res = await api.get("/cards/filter", { params });
  return res.data;
});

const cardSlice = createSlice({
  name: "cards",
  initialState: { items: [] },
  reducers: {},
  extraReducers: () => {},
});
export default cardSlice.reducer;
