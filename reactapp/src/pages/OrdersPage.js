import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { fetchData } from "../api"; // your fetch wrapper

function OrdersPage() {
  const { user, token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !token) return;

    const fetchOrders = async () => {
      try {
        const data = await fetchData(`/orders/user/${user.username}`, "GET", null, token);
        setOrders(data || []);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, token]);

  if (loading) return <p>Loading your orders...</p>;
  if (!orders.length) return <p>No orders found.</p>;

  return (
    <div className="orders-container">
  <h2>Your Orders</h2>
  <div className="orders-list">
    {orders.map((order) => (
      <div key={order.id} className="order-card">
        <h3>Order #{order.id}</h3>
        <span className={`order-status ${order.status.toLowerCase()}`}>
          {order.status}
        </span>
        <p>Payment Method: {order.paymentMethod}</p>
        <p>Total Amount: ₹{order.amount.toFixed(2)}</p>

        <h4>Items:</h4>
        <ul className="order-items">
          {order.items.map((item) => (
            <li key={item.id}>
              {item.productName} × {item.quantity} = ₹
              {(item.price * item.quantity).toFixed(2)}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
</div>

    
  );
}

export default OrdersPage;
