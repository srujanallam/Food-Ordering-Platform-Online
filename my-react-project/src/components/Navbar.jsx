import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <h1 className="logo">🍽️ Food & Beverage Hub</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/restaurants">Restaurants</Link>
        <Link to="/cart">Cart 🛒</Link>
        <Link to="/orders">My Orders</Link>
      </nav>
    </header>
  );
}

export default Navbar;
