import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/payment.css";

function Payment() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);

    const sum = storedCart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotal(sum);
  }, []);

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/cart");
      return;
    }

    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    const order = {
      orderId: "ORD" + Date.now(),
      items: cart,
      total,
      paymentMethod,
      status: "Order Placed",
      time: new Date().toLocaleString()
    };

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("🎉 Order placed successfully!");
    navigate("/orders");
  };

  return (
    <>
      <Navbar />

      <section className="payment-header">
        <h2>Payment</h2>
        <p>Select a payment method to place your order</p>
      </section>

      <section className="payment-section">
        <div className="payment-card">
          <h3>Total Payable: ₹{total}</h3>

          <div className="payment-options">
            {["UPI", "Card", "COD"].map((method) => (
              <label key={method}>
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                {method === "UPI"
                  ? "UPI (Google Pay / PhonePe)"
                  : method === "Card"
                  ? "Debit / Credit Card"
                  : "Cash on Delivery"}
              </label>
            ))}
          </div>

          <button onClick={placeOrder}>Place Order</button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Payment;
