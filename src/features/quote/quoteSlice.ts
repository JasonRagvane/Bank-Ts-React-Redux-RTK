import { createSlice } from "@reduxjs/toolkit";
import { fetchQuote } from "../api/quoteApi";

const quoteSlice = createSlice({
  name: "quote",
  initialState: "Winter is coming...",
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuote.pending, () => "Loading...")
      .addCase(fetchQuote.fulfilled, (_, action) => action.payload)
      .addCase(fetchQuote.rejected, () => "Error fetching quote");
  },
});

export default quoteSlice.reducer;
