import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/home.css";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    // Welcome alert (once per session)
    if (!sessionStorage.getItem("visited")) {
      alert("Welcome to Food & Beverage Hub 🍽️🍹");
      sessionStorage.setItem("visited", "true");
    }
  }, []);

  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <h2>Order From Your Favorite Restaurants & Beverage Stores</h2>
          <p>
            Discover quality food and beverages from local vendors.
            Customize your drinks, add meals to cart, and enjoy quick delivery.
          </p>

          <button
            onClick={() => navigate("/restaurants")}
            onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          >
            Explore Restaurants
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
