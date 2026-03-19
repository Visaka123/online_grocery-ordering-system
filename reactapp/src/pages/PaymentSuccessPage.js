import React from "react";
import { Link } from "react-router-dom";
import "./PaymentSuccessPage.css";

function PaymentSuccessPage() {
  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon">✅</div>
        <h2>Payment Successful!</h2>
        <p>Your order has been placed successfully.</p>
        <p className="order-note">You will receive an email with your order details shortly.</p>

        <div className="success-actions">
          <Link to="/products" className="btn primary">
            Continue Shopping
          </Link>
          <Link to="/orders" className="btn secondary">
            View Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaymentSuccessPage;
