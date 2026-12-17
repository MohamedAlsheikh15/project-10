import { useDispatch, useSelector } from "react-redux";
import "./cart.css";
import { MdDeleteForever } from "react-icons/md";
import {
  decreaseQuantity,
  increaseQuantity,
  removAndNotification,
  selectCartTotal,
} from "../../components/store/CounterSlice";
import { useState } from "react";
import PageTransition from "../../components/pageTransition";
import { Link } from "react-router-dom";

function Cart() {
  const total = useSelector(selectCartTotal);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  return (
    <PageTransition>
      <div className="checkout parnt">
        <div className="ordersummary">
          <h1>Order Summary</h1>
          <div className="items">
            {items.length >= 1 ? (
              items.map((item) => (
                <div className="item_cart" key={item.id}>
                  <div className="image_name">
                    <div className={`img_item ${isLoading ? "in_img" : ""}`}>
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        onLoad={() => setIsLoading(false)}
                      />
                    </div>
                  </div>
                  <div className="content">
                    <h4>{item.title}</h4>
                    <p className="price_item">{item.price} $</p>
                    <div className="quantity_control">
                      <button
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button
                        onClick={() => dispatch(increaseQuantity(item.id))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="delete_item"
                    onClick={() => dispatch(removAndNotification(item))}
                  >
                    <MdDeleteForever />
                  </button>
                </div>
              ))
            ) : (
              <div className="parnt">
                <h1>Your shopping cart is empty.</h1>
              </div>
            )}
          </div>

          <div className="bottom_summary">
            <div className="shop_table">
              <p>Total:</p>
              {/* // نعرض الاجمالي بخانتين عشريتين مثل 149.99 */}
              <span className="total_checkout"> {total.toFixed(2) +" $"}</span>
            </div>
            <div className="button_div">
              <Link to="/payment" state={{ total }}>
                Place Order
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default Cart;
