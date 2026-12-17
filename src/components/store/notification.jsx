import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const NotificationSlice = createSlice({
  name: "Notification",

  initialState: {
    items: [],
  },
  reducers: {
    Noti: (state, action) => {
      const item = action.payload;
      toast.success(
        <div className="stoast_wrapper">
          <img src={item.thumbnail} alt={item.title} />
          <div className="stoast_content">
            <strong>{item.title}</strong>
            added to Cart
            <div>
              <Link to="/cart" className="btn">
                View Cart
              </Link>
            </div>
          </div>
        </div>,
        { duration: 3500 },
      );
    },
    NotiFavorites: (state, action) => {
      const { product, text } = action.payload;
      toast.success(
        <div className="stoast_wrapper">
          <div className="stoast_content">
            <strong>{product.title}</strong>
            added to {text}
          </div>
        </div>,
        { duration: 3500 },
      );
    },
    NotiRemov: (state, action) => {
      const { product, text } = action.payload;
      toast.error(
        <div className="stoast_wrapper">
          <div className="stoast_content">
            <strong>{product.title}</strong>
            Removed from {text}
          </div>
        </div>,
        { duration: 5000 },
      );
    },
  },
});
export const { Noti, NotiRemov, NotiFavorites } = NotificationSlice.actions;
export default NotificationSlice.reducer;
