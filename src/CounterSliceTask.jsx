import {createSlice} from "@reduxjs/toolkit";

export const CounterSliceTask = createSlice({
    name : "counter",
    initialState : {
        no : 0
    },
    reducers : {
        increment : (state,action)=>{
            state.no += Number(action.payload)
        },
        decrement : (state,action)=>{
            state.no -= Number(action.payload)
        },
    }
})

export const {increment,decrement} = CounterSliceTask.actions
export default CounterSliceTask.reducer