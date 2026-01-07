import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/cart.css";

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQty = (index) => {
    const updated = [...cart];
    updated[index].quantity += 1;
    updateCart(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...cart];
    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
    } else {
      updated.splice(index, 1);
    }
    updateCart(updated);
  };

  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    updateCart(updated);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const goToPayment = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    navigate("/payment");
  };

  return (
    <>
      <Navbar />

      <section className="cart-header">
        <h2>Your Cart</h2>
        <p>Review your selected items</p>
      </section>

      <section className="cart-section">
        {cart.length === 0 ? (
          <p>Your cart is empty 🛒</p>
        ) : (
          cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p>{item.restaurantName}</p>
                <p>
                  ₹{item.price} × {item.quantity}
                </p>
              </div>

              <div className="quantity-controls">
                <button onClick={() => decreaseQty(index)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(index)}>+</button>
                <button onClick={() => removeItem(index)}>❌</button>
              </div>
            </div>
          ))
        )}

        <div className="cart-total">
          <h3>Total Amount: ₹{total}</h3>
          <button onClick={goToPayment}>
            Proceed to Payment
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Cart;
