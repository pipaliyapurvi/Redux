import React from 'react'
import { createSlice } from "@reduxjs/toolkit";

const CrudCounter = createSlice({
    name: 'crud',
    initialState: {
        list: [],
    },
    reducers: {
        addRecord: (state, action) => {
            state.list.push(action.payload);
        },
        updateRecord: (state, action) => {
            const { index, newData } = action.payload;
            state.list[index] = newData;
        },
        deleteRecord: (state, action) => {
            state.list.splice(action.payload, 1);
        },
    },
});
export const {addRecord, updateRecord, deleteRecord } = CrudCounter.actions
export default CrudCounter.reducer
