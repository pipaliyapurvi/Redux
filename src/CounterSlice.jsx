import { createSlice } from "@reduxjs/toolkit";

export const CounterSlice = createSlice({
    name: 'cdmi',
    initialState: {
        no: 0,
        st: "Hello"
    },
    reducers: {
        incre: (state) => {

            state.no += 1
        },
        decre: (state) => {
            state.no -= 1
        },
    }
})

export default CounterSlice.reducer
export const { incre, decre } = CounterSlice.actions