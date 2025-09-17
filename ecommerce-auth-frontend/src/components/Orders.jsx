import React from "react";
import { useCart } from "../context/CartContext.jsx";

export default function Orders() {
  const { orders } = useCart();

  return (
    <div className="page-container">
      <h2>📦 Order History</h2>

      {orders.length === 0 ? (
        <p>No previous orders found.</p>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <h3>Order #{order.id}</h3>
              <p className="order-date">📅 {order.date}</p>
              <p className="order-total">💰 Total: ${order.total}</p>
              <ul className="order-items">
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.name} - ${item.price} x {item.quantity || 1}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
