import { configureStore } from "@reduxjs/toolkit"
import { authApi } from "@/src/store/api/authApi"
import { orderApi } from "./api/ordersApi"
import { productsApi } from "./api/productsApi"
import { userApi } from "./api/userApi"

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(productsApi.middleware)
      .concat(userApi.middleware)
      .concat(orderApi.middleware),
})
