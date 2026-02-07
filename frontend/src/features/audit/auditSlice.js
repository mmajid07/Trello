import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchAudit = createAsyncThunk("audit/get", async (boardId) => {
  const res = await api.get(`/audit/${boardId}`);
  return res.data;
});

const auditSlice = createSlice({
  name: "audit",
  initialState: { items: [] },
  extraReducers: (b) => {
    b.addCase(fetchAudit.fulfilled, (s, a) => {
      s.items = a.payload;
    });
  },
});

export default auditSlice.reducer;
