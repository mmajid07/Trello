import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const createList = createAsyncThunk(
  "lists/create",
  api.post.bind(null, "/lists"),
);
export const reorderLists = createAsyncThunk(
  "lists/reorder",
  api.post.bind(null, "/lists/reorder"),
);

const listSlice = createSlice({
  name: "lists",
  initialState: { items: [] },
  reducers: {},
  extraReducers: () => {},
});
export default listSlice.reducer;
