
import { FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../../img/logo.png";
import logoDark from "../../img/logoDark.png";
import { TiShoppingCart } from "react-icons/ti";
import "./header.css";

import { useSelector } from "react-redux";
import { useTheme } from "../Theme/useTheme";
import SarchBox from "./SarchBox";

export default function TopHeader() {
  const items = useSelector((state) => state.cart.items.length);
  const itemsFavorites = useSelector((state) => state.Favorites.items.length);

  const { theme } = useTheme();

  return (
    <div className="top_header">
      <div className="container">
        <Link to="/">
          <img
            src={theme === "dark" ? logoDark : logo}
            alt="Logo"
          />
        </Link>

        <SarchBox />

        <div className="header_icons">
          <div className="icon">
            <Link to="/favorites">
              <FaRegHeart />
              <span className="count">{itemsFavorites}</span>
            </Link>
          </div>

          <div className="icon">
            <Link to="/cart">
              <TiShoppingCart />
              <span className="count">{items}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
