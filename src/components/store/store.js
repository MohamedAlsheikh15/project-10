
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import cartReducer from "./CounterSlice";
import Notification from "./notification";
import FavoritesSlice from "./FavoritesSlice";
import authReducer from "./authSlice";

import { productsApi } from "./productsApi";
import { authApi } from "./authApi";

const persistConfig = {
  key: "root",
  storage: storage.default,
  blacklist: [productsApi.reducerPath, authApi.reducerPath],
};

const rootReducer = combineReducers({
  cart: cartReducer,
  notification: Notification,
  Favorites: FavoritesSlice,
  auth: authReducer,

  [productsApi.reducerPath]: productsApi.reducer,
  [authApi.reducerPath]: authApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/REGISTER",
          "persist/PAUSE",
          "persist/PURGE",
          "persist/FLUSH",
        ],
      },
    }).concat(productsApi.middleware, authApi.middleware),
});

export const persistor = persistStore(store);
