import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./common/Navbar.jsx";
import Footer from "./common/Footer.jsx";
import Home from "./Home.jsx";
import ProductList from "./ProductList.jsx";
import ProductDetail from "./ProductDetail.jsx";
import Dashboard from "./Dashboard.jsx";
import Cart from "./Cart.jsx";
import Checkout from "./Checkout.jsx";
import Orders from "./Orders.jsx";
import Login from "./Login.jsx";
import Signup from "./Signup.jsx";
import ForgotPassword from "./ForgotPassword.jsx";
import ResetPassword from "./ResetPassword.jsx";
import ProtectedRoute from "../routes/ProtectedRoute.jsx";
import { CartProvider } from "../context/CartContext.jsx";

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        
        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* 404 Page */}
        <Route
          path="*"
          element={<h2 className="error-message">404 - Page Not Found 🚫</h2>}
        />
      </Routes>
      <Footer />
    </CartProvider>
  );
}
