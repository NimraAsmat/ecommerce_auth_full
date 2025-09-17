import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]); 

  // Add item to cart
  const addToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    alert(`${product.name} added to cart ✅`);
  };


  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    alert("Item removed from cart ❌");
  };

  
  const isInCart = (id) => cartItems.some((item) => item.id === id);


  const clearCart = () => setCartItems([]);

 
  const getTotalPrice = () => {
    return cartItems.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    );
  };

  const placeOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty 🛒");
      return;
    }

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: cartItems,
      total: getTotalPrice(),
    };

    setOrders((prev) => [...prev, newOrder]); 
    setCartItems([]); 
    alert("Order placed successfully ✅");
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        isInCart,
        clearCart,
        getTotalPrice,
        placeOrder,
        orders,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
