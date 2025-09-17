import React from "react";
import { useAuth } from "../context/AuthContext.jsx";
import ProductList from "./ProductList.jsx";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <h2>Welcome, {user?.username || "User"}! To Explore Electronics Store</h2>
      <ProductList />
    </div>
  );
}
