import { createSlice } from "@reduxjs/toolkit";

const quoteSlice = createSlice({
  name: "quote",
  initialState: "Winter is coming...",
  reducers: {
    putQuote: (_: string, action) => action.payload,
  },
});

// type: 'quote/putQuote'
export const { putQuote } = quoteSlice.actions;
export default quoteSlice.reducer;
