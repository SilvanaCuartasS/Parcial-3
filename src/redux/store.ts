import { configureStore } from "@reduxjs/toolkit";
import UserSlice from "./slices/UserSlice";
import  ProductSlice  from "./slices/ProductSlice";


export const store = configureStore({
  reducer: {
    auth: UserSlice,
    products: ProductSlice,
  },

});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;