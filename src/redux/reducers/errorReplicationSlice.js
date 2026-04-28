import { createSlice } from "@reduxjs/toolkit";

export const errorReplicationSlice = createSlice({
    name: "errorReplications",
    initialState: {
        data: [],
        totalItems: 0,
        currentPage: 1,
    },
    reducers: {
        saveData: (state, action) => {
            state.data = action.payload;
        },
        saveTotalItems: (state, action) => {
            state.totalItems = action.payload;
        },
        saveCurrentPage: (state, action) => {
            state.currentPage = action.payload;
        },
    }
});

export const {
    saveData,
    saveTotalItems,
    saveCurrentPage
} = errorReplicationSlice.actions;

export default errorReplicationSlice.reducer;
