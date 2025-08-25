import { configureStore } from "@reduxjs/toolkit";
import CounterSlice from "./CounterSlice";
import CounterSliceTask from "./CounterSliceTask";
import crudReducer from "./CrudCounter";

export default configureStore({
    reducer: {

        demo: CounterSlice,
        counter: CounterSliceTask,
        crud: crudReducer,


    }
})