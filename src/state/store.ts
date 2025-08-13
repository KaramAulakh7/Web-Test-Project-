import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { GenericApi } from "./api";
import authSlice from "./slice/auth.slice";


const store = configureStore({
  reducer: {
    [GenericApi.reducerPath]: GenericApi.reducer,
    [authSlice.name]: authSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(GenericApi.middleware),
  devTools: true,
});
export type StoreModel = ReturnType<typeof store.getState>;
setupListeners(store.dispatch);
export type AppDispatch = typeof store.dispatch;
export default store;