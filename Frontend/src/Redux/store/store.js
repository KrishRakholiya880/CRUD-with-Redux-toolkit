import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../slices/authSlice/authSlice";
import productReducer from "../slices/productSlice/productSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productReducer,
  },
});
