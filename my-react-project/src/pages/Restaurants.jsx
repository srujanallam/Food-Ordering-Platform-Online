import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { restaurants } from "../data/data";
import "../styles/restaurant.css";

function Restaurants() {
  const navigate = useNavigate();

  const viewMenu = (id) => {
    navigate(`/menu/${id}`);
  };

  return (
    <>
      <Navbar />

      <section className="page-title">
        <h2>Available Restaurants</h2>
        <p>Select a restaurant to explore food & beverages</p>
      </section>

      <section className="restaurant-section">
        <div className="restaurant-grid">
          {restaurants.map((restaurant) => (
            <div className="restaurant-card" key={restaurant.id}>
              <img src={restaurant.image} alt={restaurant.name} />

              <div className="restaurant-info">
                <h3>{restaurant.name}</h3>
                <p>{restaurant.cuisine}</p>
                <span>⭐ {restaurant.rating} Rating</span>

                <button onClick={() => viewMenu(restaurant.id)}>
                  View Menu
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Restaurants;
