import { createSlice } from "@reduxjs/toolkit";

const roleSlice = createSlice({
  name: "role",
  initialState: {
    current: "viewer", // "viewer" or "admin"
  },
  reducers: {
    setRole: (state, action) => {
      state.current = action.payload;
    },
  },
});

export const { setRole } = roleSlice.actions;
export default roleSlice.reducer;