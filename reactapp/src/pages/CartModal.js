import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./CartModal.css";

export default function CartModal({ onClose }) {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleIncrease = (item) => updateQuantity(item.id, item.qty + 1);
  const handleDecrease = (item) => item.qty > 1 && updateQuantity(item.id, item.qty - 1);
  const handleRemove = (item) => removeFromCart(item.id);

  const totalPrice = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 0),
    0
  );

  const handleCheckout = () => {
    if (!cart || cart.length === 0) return alert("Your cart is empty!");
    navigate("/payment", { state: { cart } });
    onClose();
  };

  return (
    <div className="cart-modal-overlay">
      <div className="cart-modal">
        <button className="close-btn" onClick={onClose}>✖</button>
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <p className="empty-cart">🛒 Your cart is empty</p>
        ) : (
          <>
            <ul>
              {cart.map((item) => (
                <li key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <span className="item-name">{item.name}</span>
                    <div className="quantity-controls">
                      <button onClick={() => handleDecrease(item)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => handleIncrease(item)}>+</button>
                    </div>
                  </div>
                  <div className="cart-item-actions">
                    <span className="item-price">₹{(Number(item.price) || 0) * (Number(item.qty) || 0)}</span>
                    <button className="remove-btn" onClick={() => handleRemove(item)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-footer">
              <strong>Total: ₹{totalPrice}</strong>
              <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
