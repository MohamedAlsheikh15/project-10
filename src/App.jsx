import { Route, Routes } from "react-router-dom";
import BtmHeader from "./components/header/BtmHeader";
import TopHeader from "./components/header/TopHeader";
import Home from "./page/home/Home";
import ProductDetails from "./page/productDetails/ProductDetails";
import Cart from "./page/cart/Cart";
import Favorites from "./page/Favorites/Favorites";
import { AnimatePresence } from "framer-motion";
import CategoryPage from "./page/categoryPage/CategoryPage";
import SearchResults from "./page/search/SearchResults";
import AboutUs from "./page/about/About";
import Accessories from "./page/Accessories/Accessories";
import Contact from "./page/contact/Contact";
import Blog from "./page/Blog/Blog";
import BlogDetails from "./page/Blog/BlogDetails";
import Notification from "./components/Notification/Notification";
import Login from "./page/Login/Login";
import Register from "./page/Login/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./page/Profile/Profile";
import Payment from "./page/Payment/Payment";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <header>
        <TopHeader />
        <BtmHeader />
      </header>
      <Notification />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/accessories" element={<Accessories />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/login" element={<Login />} />3
          <Route path="/register" element={<Register />} />
          <Route path="/payment" element={<Payment />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}

export default App;
