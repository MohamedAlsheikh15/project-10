import { FaCartArrowDown, FaRegHeart, FaShare, FaShoppingCart, FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCarAndNotification, removAndNotification } from "../store/CounterSlice";
import {
  addToFavoritesAndNotification,
  removFavoritesAndNotification,
} from "../store/FavoritesSlice";
import ImgProdut from "./ImgProdut";

export default function Produt({ product }) {
  const isInFavorites = useSelector((state) =>
    state.Favorites.items.some((item) => item.id === product?.id),
  );
  const isInCart = useSelector((state) =>
    state.cart.items.some((item) => item.id === product.id),
  );
    const dispatch = useDispatch();

  return (
    <div className={`product ${isInCart ? "in-cart" : ""}`}>
      <Link
        to={`/product/${product.id}`}
        className="link_product"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <span className="status_cart">
          <FaCartArrowDown /> in Cart
        </span>
        <div className="img_product">
          <ImgProdut src={product.images[0]} alt={product.title} />
        </div>
        <p className="name_product">{product.title}</p>
        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>
        <p className="price">
          <span>$ {product.price}</span>
        </p>
      </Link>
      <div className="icons">


        {/* Cart */}
        {!isInCart ? (
        <span
          className="btn_addtocart"
          onClick={() => dispatch(addToCarAndNotification(product))}
        >
          <FaCartArrowDown />
        </span>
        ) : (
          <span
            className="btn_removCart"
            onClick={() => dispatch(removAndNotification(product))}
          >
            <FaShoppingCart  />
          </span>
        ) }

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
            <FaRegHeart />
          </span>
        )}
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}
