
import { useEffect, useState } from "react";
import { FaUserPlus, FaUserCircle } from "react-icons/fa";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { PiSignInBold } from "react-icons/pi";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import { categories } from "../../page/home/Home";
import ThemeToggle from "../Theme/ThemeToggle";

const NavLinks = [
  { title: "Home", link: "/" },
  { title: "About", link: "/about" },
  { title: "Accessories", link: "/accessories" },
  { title: "Blog", link: "/blog" },
  { title: "Contact", link: "/contact" },
];

export default function BtmHeader() {
  const location = useLocation();

  // Get authentication data from Redux
  const { isAuthenticated, user } = useSelector(
    (state) => state.auth
  );

  const [isCatecegoryOpen, setIsCatecegoryOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsCatecegoryOpen(false);
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="btm_header">
      <div className="container">
        <nav className="nav">
          <div className="category_nav">
            <button
              type="button"
              className="category_btn"
              onClick={() => setIsCatecegoryOpen((prev) => !prev)}
              aria-expanded={isCatecegoryOpen}
            >
              <IoMdMenu />
              <p>Browse category</p>
              <MdOutlineArrowDropDown />
            </button>

            <div
              className={`category_nav_list ${
                isCatecegoryOpen ? "active" : ""
              }`}
            >
              {categories.map((category) => (
                <Link key={category} to={`/category/${category}`}>
                  {category}
                </Link>
              ))}
            </div>
          </div>

          <ul className={`nav_links ${isMenuOpen ? "active" : ""}`}>
            {NavLinks.map((item) => (
              <li
                key={item.link}
                className={
                  location.pathname === item.link ? "active" : ""
                }
              >
                <Link to={item.link}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sign_regs_icon">

          {isAuthenticated ? (
            <Link
              to="/profile"
              className="profile_link"
              aria-label="My Profile"
              title={`Welcome ${user?.firstName || "User"}`}
            >
              {user?.image ? (
                <img src={user.image} alt="Profile" />
              ) : (
                <FaUserCircle />
              )}
            </Link>
          ) : (
            <>
              <Link to="/login" aria-label="Sign in" title="Sign in">
                <PiSignInBold />
              </Link>

              <Link to="/register" aria-label="Register" title="Register">
                <FaUserPlus />
              </Link>
            </>
          )}

          <ThemeToggle />

          <button
            type="button"
            className="mobile_menu_btn"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <IoMdClose /> : <IoMdMenu />}
          </button>
        </div>
      </div>
    </div>
  );
}
