import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbaar from "./Components/Navbaar";
import MainHomeFiles from "./Pages/Home/MainHomeFiles";
import Footer from "./Components/Footer";
import SignUp from "./Registers/SignUp";
import Login from "./Registers/Login";
import Logout from "./Registers/Logout";
import ForgotPassword from "./Registers/ForgotPassword";
import AboutPage from "./Pages/About/About";
import ContactPage from "./Pages/Contact/ContactPage";
import MyAccount from "./Components/MyAccount";
import Wishlist from "./Components/Wishlist";
import Cart from "./Components/Cart";
import ProductDetails from "./ProductDetails/ProductDetails";
import CheckoutPage from "./CheckoutPage/CheckoutPage";
import ScrollToTop from "./Components/ScrollToTop";
import ToastProvider from "./providers/ToastProvider.js";
const App = () => {
  const [cart, setCart] = useState([]);
  const [like, setLike] = useState([]);
  const [filterItems, setFilterItems] = useState([]);
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbaar cart={cart} />
      <Routes>
        <Route
          path="/"
          element={
            <MainHomeFiles
              cart={cart}
              setCart={setCart}
              like={like}
              setLike={setLike}
              filterItems={filterItems}
            />
          }
        />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/account" element={<MyAccount />} />
        <Route
          path="/wishlist"
          element={<Wishlist like={like} setLike={setLike} />}
        />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route
          path="/ProductDetails/:id"
          element={
            <ProductDetails
              cart={cart}
              setCart={setCart}
              like={like}
              setLike={setLike}
              filterItems={filterItems}
            />
          }
        />
        <Route
          path="/CheckoutPage/:id"
          element={<CheckoutPage cart={cart} setCart={setCart} />}
        />
      </Routes>
      <Footer />
      <ToastProvider />
    </BrowserRouter>
  );
};

export default App;
