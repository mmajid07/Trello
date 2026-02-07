import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import boardReducer from "../features/boards/boardSlice";
import listReducer from "../features/lists/listSlice";
import cardReducer from "../features/cards/cardSlice";
import auditReducer from "../features/audit/auditSlice";

export default configureStore({
  reducer: {
    auth: authReducer,
    boards: boardReducer,
    lists: listReducer,
    cards: cardReducer,
    audit: auditReducer,
  },
});
