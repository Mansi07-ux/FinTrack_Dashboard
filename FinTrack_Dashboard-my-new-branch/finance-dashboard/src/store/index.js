import { configureStore } from "@reduxjs/toolkit";
import transactionsReducer from "./transactionsSlice";
import roleReducer from "./roleSlice";

const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    role: roleReducer,
  },
});

export default store;