import React from "react";
import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cartItems, getTotalPrice, placeOrder } = useCart();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    placeOrder();
    navigate("/orders"); 
  };

  return (
    <div className="page-container">
      <h2>Checkout</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty 🛒</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id}>
                {item.name} - ${item.price} x {item.quantity || 1}
              </li>
            ))}
          </ul>
          <h3>Total: ${getTotalPrice()}</h3>
          <button className="btn" onClick={handlePlaceOrder}>
            Place Order ✅
          </button>
        </>
      )}
    </div>
  );
}
