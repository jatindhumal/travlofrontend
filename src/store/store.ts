import { configureStore } from "@reduxjs/toolkit";
import plansReducer from "./plansSlice";
import cartReducer from "./cartSlice";

const store = configureStore({
  reducer: {
    plans: plansReducer,
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
