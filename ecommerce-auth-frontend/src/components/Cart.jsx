import React from "react";
import { useCart } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart, getTotalPrice } = useCart();

  return (
    <div className="page-container">
      <h2>🛒 Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              {item.name} - ${item.price} x {item.quantity || 1}
              <button className="btn" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}
          <h3>Total: ${getTotalPrice()}</h3>
          <div className="cart-actions">
            <button className="btn-logout" onClick={clearCart}>
              Clear Cart
            </button>
            <Link to="/checkout">
              <button className="btn">Proceed to Checkout</button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
