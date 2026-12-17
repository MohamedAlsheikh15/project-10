import {
  FaHeart,
  FaRegHeart,
  FaShare,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import {
  addToCarAndNotification,
  removAndNotification,
} from "../../components/store/CounterSlice";
import { useDispatch, useSelector } from "react-redux";
import { MdDeleteForever } from "react-icons/md";
import {
  addToFavoritesAndNotification,
  removFavoritesAndNotification,
} from "../../components/store/FavoritesSlice";

import toast from "react-hot-toast";
function ProductDetailsItem({ product }) {
  const dispatch = useDispatch();
  const isInCart = useSelector((state) =>
    state.cart.items.some((item) => item.id === product?.id),
  );
  const isInFavorites = useSelector((state) =>
    state.Favorites.items.some((item) => item.id === product?.id),
  );
  return (
    <>
      <div className="details_item">
        <h1 className="product_name">{product.title}</h1>
        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>
        <p className="price">
          Price: <span>${product.price}</span>
        </p>
        <h5>
          Availability: <span>{product.availabilityStatus}</span>
        </h5>
        <h5 className="brand">
          Brand: <span>{product.brand}</span>
        </h5>
        <p className="desc">{product.description}</p>
        <h5 className="stock">
          <span>Hurry Up! only {product.stock} products left in stock.</span>
        </h5>
        <div className="icons">
          {!isInCart ? (
            <p
              className="btn"
              onClick={() => dispatch(addToCarAndNotification(product))}
            >
              Add to
              <FaShoppingCart />
            </p>
          ) : (
            <p
              className="btn Remove "
              onClick={() => dispatch(removAndNotification(product))}
            >
              Remove
              <MdDeleteForever />
            </p>
          )}

          {!isInFavorites ? (
            <span
              className="btn_addtoFavorites"
              onClick={() => dispatch(addToFavoritesAndNotification(product))}
            >
              <FaRegHeart />
            </span>
          ) : (
            <span
              className="btn_removFavorites"
              onClick={() => dispatch(removFavoritesAndNotification(product))}
            >
              <FaHeart />
            </span>
          )}
          <span
            className="btn_share"
            onClick={() => {
              toast.error(
                <div className="stoast_wrapper">
                  <p>The feature will be added in the future.</p>
                </div>,
                { duration: 5000 },
              );
            }}
          >
            <FaShare />
          </span>
        </div>
      </div>
    </>
  );
}

export default ProductDetailsItem;
