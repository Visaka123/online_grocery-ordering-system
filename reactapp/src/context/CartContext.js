import React, { createContext, useContext, useState } from "react";
import { fetchData } from "../api.js";

export const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children, username, token }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, qty = 1) => {
    const quantity = Math.max(Number(qty) || 1, 1);
    const price = Number(product.price) || 0;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + quantity } : item
        );
      }
      return [...prev, { ...product, qty: quantity, price }];
    });
  };

  const updateQuantity = (id, qty) => {
    const quantity = Math.max(Number(qty) || 1, 1);
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: quantity } : item))
    );
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);

  // ✅ Checkout with backend
  const checkout = async (paymentMethod = "card") => {
    if (!username || !token) {
      alert("User not logged in");
      return;
    }

    try {
      console.log("Sending cart items to backend:", cart);

      // Add each item to backend cart
      for (const item of cart) {
        await fetchData(
          `/cart/add?username=${username}&productId=${item.id}&qty=${item.qty}`,
          "POST",
          null,
          token
        );
      }

      // Checkout with payment method
      const res = await fetchData(
        `/cart/checkout?username=${username}&method=${paymentMethod}`,
        "POST",
        null,
        token
      );

      console.log("Checkout response:", res);

      clearCart();
      alert(res.message || "✅ Payment successful! Your order is placed.");
      return res;
    } catch (err) {
      console.error("Checkout failed:", err);
      alert("❌ Checkout failed. Please try again.");
      throw err;
    }
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, checkout }}
    >
      {children}
    </CartContext.Provider>
  );
};
