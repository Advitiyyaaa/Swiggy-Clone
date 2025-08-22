import CartReducer from "./Cartslicer";
import { configureStore } from "@reduxjs/toolkit";

export const Store = configureStore({
    reducer: {
        cartslicer:CartReducer, 
    }
});