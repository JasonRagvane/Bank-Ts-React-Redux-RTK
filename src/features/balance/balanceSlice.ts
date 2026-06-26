import { createSlice } from "@reduxjs/toolkit";

const balanceSlice = createSlice({
  name: "balance",
  initialState: 0,
  reducers: {
    deposit: (state: number, action) => state + action.payload,
    withdraw: (state: number, action) =>
      state - action.payload <= 0 ? 0 : state - action.payload,
  },
});
//type 'balance/deposit type 'balance/withdraw'
export const { deposit, withdraw } = balanceSlice.actions;
export default balanceSlice.reducer;
