import { createSlice } from "@reduxjs/toolkit";
import { transactions } from "../data/mockData";

const transactionsSlice = createSlice({
  name: "transactions",
  initialState: {
    list: transactions,       // all transaction records
    filterCategory: "All",    // selected category filter
    filterType: "All",        // income / expense / All
    searchQuery: "",          // search box text
    sortBy: "date",           // which column to sort
    sortOrder: "desc",        // asc or desc
  },
  reducers: {
    addTransaction: (state, action) => {
      state.list.push(action.payload);
    },
    deleteTransaction: (state, action) => {
      state.list = state.list.filter((t) => t.id !== action.payload);
    },
    setFilterCategory: (state, action) => {
      state.filterCategory = action.payload;
    },
    setFilterType: (state, action) => {
      state.filterType = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
  },
});

export const {
  addTransaction,
  deleteTransaction,
  setFilterCategory,
  setFilterType,
  setSearchQuery,
  setSortBy,
  setSortOrder,
} = transactionsSlice.actions;

export default transactionsSlice.reducer;