import React, { useState, useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { fetchData } from "../api.js";
import "./PaymentPage.css";

function PaymentPage() {
  const { state } = useLocation();
  const { clearCart } = useCart();
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();

  const cart = state?.cart || [];
  const [loading, setLoading] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState("razorpay");
  const [totalAmount, setTotalAmount] = useState(0);

  // Calculate total amount
  useEffect(() => {
    const total = cart.reduce(
      (sum, item) => sum + (item.qty || 0) * (Number(item.price) || 0),
      0
    );
    setTotalAmount(total);
  }, [cart]);

  const handlePayment = async () => {
    if (!user || !token) {
      return alert("User not logged in");
    }
    setLoading(true);

    try {
      // 1️⃣ Add items to backend cart
      for (const item of cart) {
        await fetchData(
          `/cart/add?username=${user.username}&productId=${item.id}&qty=${item.qty}`,
          "POST",
          null,
          token
        );
      }

      // 2️⃣ Checkout to get order info
      const orderRes = await fetchData(
        `/cart/checkout?username=${user.username}&method=${selectedMethod}`,
        "POST",
        null,
        token
      );

      if (!orderRes) throw new Error("Checkout failed");

      const orderId = orderRes.orderId;
      const total = orderRes.totalAmount;

      if (selectedMethod === "razorpay") {
        // 3️⃣ Create Razorpay order
        const razorpayRes = await fetchData(
          `/payment/create-order?orderId=${orderId}`,
          "POST",
          null,
          token
        );

        const options = {
          key: "rzp_test_your_test_key_here", // Replace with your Razorpay key
          amount: total * 100, // amount in paise
          currency: "INR",
          name: "My Grocery Store",
          description: "Order Payment",
          order_id: razorpayRes.orderId,
          handler: function (response) {
            // ✅ Navigate to PaymentSuccessPage on successful payment
            clearCart();
            navigate("/payment-success", { state: { orderId, amount: total } });
          },
          prefill: {
            name: user.username,
            email: user.email,
          },
          theme: { color: "#4CAF50" },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        // ✅ For UPI / NetBanking – simulate success
        clearCart();
        navigate("/payment-success", { state: { orderId, amount: total } });
      }
    } catch (err) {
      console.error("Payment failed:", err);
      alert("❌ Payment failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-box">
        <h2>Checkout</h2>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} × {item.qty} = ₹{(item.qty * item.price).toFixed(2)}
              </li>
            ))}
          </ul>
          <h3>Total: ₹{totalAmount.toFixed(2)}</h3>
        </div>

        <div className="payment-methods">
          <h3>Select Payment Method</h3>
          <div className="method-options">
            <label className={selectedMethod === "razorpay" ? "active" : ""}>
              <input
                type="radio"
                value="razorpay"
                checked={selectedMethod === "razorpay"}
                onChange={() => setSelectedMethod("razorpay")}
              />
              <img src="/images/razorpay.png" alt="Razorpay" />
              Card / UPI / NetBanking
            </label>

            <label className={selectedMethod === "upi" ? "active" : ""}>
              <input
                type="radio"
                value="upi"
                checked={selectedMethod === "upi"}
                onChange={() => setSelectedMethod("upi")}
              />
              <img src="/images/upi.png" alt="UPI" />
              UPI
            </label>

            <label className={selectedMethod === "netbanking" ? "active" : ""}>
              <input
                type="radio"
                value="netbanking"
                checked={selectedMethod === "netbanking"}
                onChange={() => setSelectedMethod("netbanking")}
              />
              <img src="/images/netbanking.png" alt="Net Banking" />
              Net Banking
            </label>
          </div>
        </div>

        <button className="pay-btn" onClick={handlePayment} disabled={loading}>
          {loading ? "Processing..." : `Pay ₹${totalAmount.toFixed(2)}`}
        </button>
      </div>
    </div>
  );
}

export default PaymentPage;
