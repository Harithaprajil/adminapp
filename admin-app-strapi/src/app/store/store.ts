import { configureStore } from "@reduxjs/toolkit";
import categorySliceReducer from "../categories/categoriesSlice";
import productsReducer from "../products/productSlice";
import addProductReducer from "../products/add/addProductSlice";
import editProductReducer from "../products/edit/[id]/editProductSlice";

const store = configureStore({
  reducer: {
        category: categorySliceReducer,
    products:productsReducer,
    addProduct:addProductReducer,
    editProduct:editProductReducer

  },
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;