import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchBoards = createAsyncThunk("boards/get", async () => {
  const res = await api.get("/boards");
  return res.data;
});

export const createBoard = createAsyncThunk("boards/create", async (name) => {
  const res = await api.post("/boards", { name });
  return res.data;
});

/* ✅ ADD THIS */
export const deleteBoard = createAsyncThunk("boards/delete", async (id) => {
  await api.delete(`/boards/${id}`);
  return id;
});

export const inviteMember = createAsyncThunk(
  "boards/invite",
  async ({ id, email }) => {
    await api.post(`/boards/${id}/invite`, { email });
  },
);

const boardSlice = createSlice({
  name: "boards",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoards.pending, (s) => {
        s.loading = true;
      })
      .addCase(fetchBoards.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload;
      })
      .addCase(fetchBoards.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message;
      })
      .addCase(createBoard.fulfilled, (s, a) => {
        s.items.push(a.payload);
      })
      /* ✅ HANDLE DELETE */
      .addCase(deleteBoard.fulfilled, (s, a) => {
        s.items = s.items.filter((b) => b._id !== a.payload);
      });
  },
});

export default boardSlice.reducer;
