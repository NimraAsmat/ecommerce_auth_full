import React from "react";
import { Link } from "react-router-dom";
import Button from "./common/Button.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { cartItems, addToCart, removeFromCart } = useCart();

  const inCart = cartItems.some((item) => item.id === product.id);

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} className="product-image" />
      </Link>

      <h3 className="product-name">
        <Link
          to={`/product/${product.id}`}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          {product.name}
        </Link>
      </h3>

      <p className="product-price">${product.price}</p>
      <p className="product-description">{product.description}</p>

      {!inCart ? (
        <Button onClick={() => addToCart(product)}>Add to Cart</Button>
      ) : (
        <Button onClick={() => removeFromCart(product.id)}>
          Remove from Cart
        </Button>
      )}
    </div>
  );
}
