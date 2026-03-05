import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  product: "",
  searchKey: "",
};

export const productSlice = createSlice({
  name: "Products",
  initialState,
  reducers: {
    allProducts: (state, action) => {
      const existingIds = new Set(state.products.map((item) => item.id));
      const newData = action.payload.filter(
        (item) => !existingIds.has(item.id)
      );
      state.products = [...state.products, ...newData];
    },
    singleProduct: (state, action) => {
      state.product = action.payload;
    },
    setSearchKey: (state, action) => {
      state.searchKey = action.payload;
    },
    addProduct: (state, action) => {
      state.products = [action.payload, ...state.products];
    },
    removeProduct: (state, action) => {
      state.products = state.products.filter(
        (item) => item.id !== action.payload
      );
    },
    updateProduct: (state, action) => {
      state.products = state.products.map((item) =>
        item.id === action.payload.id ? action.payload : item
      );
    },
  },
});

export const {
  allProducts,
  singleProduct,
  setSearchKey,
  addProduct,
  updateProduct,
  removeProduct,
} = productSlice.actions;
export default productSlice.reducer;
