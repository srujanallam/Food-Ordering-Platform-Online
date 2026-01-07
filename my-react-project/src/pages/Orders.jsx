import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders.reverse());
  }, []);

  const getOrderStatus = () => {
    const statuses = [
      "Order Placed",
      "Preparing",
      "Out for Delivery",
      "Delivered"
    ];
    return statuses[Math.floor(Math.random() * statuses.length)];
  };

  return (
    <>
      <Navbar />

      <section className="orders-header">
        <h2>My Orders</h2>
        <p>Track your food & beverage orders</p>
      </section>

      <section className="orders-section">
        {orders.length === 0 ? (
          <p>No orders placed yet 📦</p>
        ) : (
          orders.map((order, index) => (
            <div className="order-card" key={index}>
              <h4>Order ID: {order.orderId}</h4>

              <div className="order-meta">
                {order.time} | Payment: {order.paymentMethod}
              </div>

              <ul className="order-items">
                {order.items.map((item, i) => (
                  <li key={i}>
                    {item.name} × {item.quantity}
                  </li>
                ))}
              </ul>

              <div className="order-status">
                Status: {getOrderStatus()}
              </div>

              <div style={{ marginTop: "10px", fontWeight: "bold" }}>
                Total Paid: ₹{order.total}
              </div>
            </div>
          ))
        )}
      </section>

      <Footer />
    </>
  );
}

export default Orders;
