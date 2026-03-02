import { createSlice } from "@reduxjs/toolkit";
import { DEFAULT_ITEMS } from "../data/items";
const fetchStatusSlice = createSlice({
  name: "fetchStatus",
  initialState: {
    fetchDone: false, //false: 'PENDING' or true:'DONE'
    currentlyFetching: false,
  },

  reducers: {
    MarkFetchDone: (state) => {
      state.fetchDone = true;
    },

    MarkFetchingStarted: (state) => {
      state.currentlyFetching = true;
    },

    MarkFetchingFinished: (state) => {
      state.currentlyFetching = false;
    },
  },
});

export const fetchStatusActions = fetchStatusSlice.actions;

export default fetchStatusSlice;
