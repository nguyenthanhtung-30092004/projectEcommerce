import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./feature/cartSlice";
import authenSlice from "./feature/authenSlice";
const store = configureStore({
  reducer: {
    carts: cartSlice,
    authen: authenSlice,
  },
});

export default store;
