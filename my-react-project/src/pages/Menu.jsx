import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { restaurants } from "../data/data";
import "../styles/menu.css";

function Menu() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    const selected = restaurants.find(
      (r) => r.id === parseInt(id)
    );

    if (!selected) {
      alert("No restaurant selected!");
      navigate("/restaurants");
    } else {
      setRestaurant(selected);
    }
  }, [id, navigate]);

  const addToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find((c) => c.id === item.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${item.name} added to cart 🛒`);
  };

  if (!restaurant) return null;

  return (
    <>
      <Navbar />

      <section className="menu-header">
        <h2>{restaurant.name} - Menu</h2>
        <p>Select items and add them to cart</p>
      </section>

      <section className="menu-section">
        <div className="menu-grid">
          {restaurant.menu.map((item) => (
            <div className="menu-card" key={item.id}>
              <h4>{item.name}</h4>
              <div className="menu-type">{item.type}</div>
              <div className="menu-price">₹{item.price}</div>
              <button onClick={() => addToCart(item)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Menu;
