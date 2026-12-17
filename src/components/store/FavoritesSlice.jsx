import { createSlice } from "@reduxjs/toolkit";
import { NotiFavorites, NotiRemov } from "./notification";

const FavoritesSlice = createSlice({
  name: "Favorites",
  initialState: {
    items: [],
  },
  reducers: {
    addToFavorites: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find(
        (cartItem) => cartItem.id === item.id,
      );
      console.log(state);
      console.log(item)
      if (!existingItem) {
        state.items.push(item);
      }
    },
    removeFromFavorites: (state, action) => {
      state.items = state.items.filter(
        (cartItem) => cartItem.id !== action.payload,
      );
    },
  },
});
export const { addToFavorites, removeFromFavorites } = FavoritesSlice.actions;
export default FavoritesSlice.reducer;

export const addToFavoritesAndNotification =
  (product) => (dispatch, getState) => {
    if (!(getState().Favorites.items.some((item) => item.id === product.id))) {
      dispatch(addToFavorites(product));
      dispatch(NotiFavorites({ product: product, text: "Favorites" }));
    }
  };
export const removFavoritesAndNotification =
  (product) => (dispatch, getState) => {
    if (getState().Favorites.items.some((item) => item.id === product.id)) {
      dispatch(removeFromFavorites(product.id));
      dispatch(NotiRemov({ product: product, text: "Favorites" }));
    }
  };
