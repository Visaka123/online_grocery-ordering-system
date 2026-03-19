import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + (item.qty || 0) * (Number(item.price) || 0),
    0
  );

  const handleCheckout = () => {
    if (!cart || cart.length === 0) return alert("Your cart is empty!");
    navigate("/payment", { state: { cart } });
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <span>{item.name}</span> – ₹{Number(item.price).toFixed(2)} ×{" "}
              <span>{item.qty}</span>
            </div>
          ))}
          <h3>Total: ₹{total.toFixed(2)}</h3>
          <button onClick={handleCheckout} className="checkout-btn">
            Proceed to Payment
          </button>
        </>
      )}
    </div>
  );
}

export default CartPage;
