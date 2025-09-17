import React from "react";
import { useParams } from "react-router-dom";
import { dummyProducts } from "./ProductList.jsx";
import { useCart } from "../context/CartContext.jsx"; 

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, isInCart, removeFromCart } = useCart(); 
  const product = dummyProducts.find((p) => p.id === parseInt(id)) || {};

  if (!product.id) {
    return <h2 className="error-message">Product Not Found 🚫</h2>;
  }

  return (
    <div className="page-container">
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} width="200" />
      <p>${product.price}</p>
      <p>{product.description}</p>

      {/* Button toggle karega Add / Remove */}
      {isInCart(product.id) ? (
        <button className="btn btn-danger" onClick={() => removeFromCart(product.id)}>
          Remove from Cart 
        </button>
      ) : (
        <button className="btn btn-primary" onClick={() => addToCart(product)}>
          Add to Cart 
        </button>
      )}
    </div>
  );
}
