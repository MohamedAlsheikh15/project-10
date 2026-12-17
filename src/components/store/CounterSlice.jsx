import { createSlice } from "@reduxjs/toolkit";
import { Noti, NotiRemov } from "./notification";
const CounterSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    // اضافة منتج: يضاف مرة واحدة فقط، وبدون اي اشعارات هنا
    addToCartNew: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find(
        (cartItem) => cartItem.id === item.id,
      );

      if (!existingItem) {
        state.items.push({
          id: item.id,
          title: item.title,
          price: item.price,
          thumbnail: item.thumbnail,
          quantity: 1,
        });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (cartItem) => cartItem.id !== action.payload,
      );
    },

    // زيادة كمية منتج
    increaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) item.quantity += 1;
    },

    // انقاص كمية منتج، واذا وصلت الى واحد نحذفه
    decreaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter((i) => i.id !== action.payload);
      }
    },
  },
});

export const {
  addToCartNew,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} = CounterSlice.actions;

//thunk دالة تضيف المنتج ثم ترسل الاشعار، بطريقة
export const addToCarAndNotification = (product) => (dispatch, getState) => {
  // نتحقق هل المنتج موجود في السلة قبل الاضافة
  const alreadyInCart = getState().cart.items.some(
    (item) => item.id === product.id,
  );
  if (!alreadyInCart) {
    dispatch(addToCartNew(product));
    dispatch(Noti(product));
  }
};
export const removAndNotification = (product) => (dispatch, getState) => {
  if (getState().cart.items.some((item) => item.id === product.id)) {
    dispatch(removeFromCart(product.id));
    dispatch(NotiRemov({product ,text:"Cart"}));
  }
};

export default CounterSlice.reducer;
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
