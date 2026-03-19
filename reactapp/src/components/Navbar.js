import React from "react";
import { Link } from "react-router-dom";

function NavBar({ isLoggedIn }) {
  return (
    <nav className="navbar">
      <h1 className="logo">My Grocery</h1>
      <div className="nav-links">
        <Link to="/products">Products</Link>
        {!isLoggedIn && <Link to="/login">Login</Link>}
        {!isLoggedIn && <Link to="/signup">Signup</Link>}
        {isLoggedIn && <Link to="/admin">Admin</Link>}
      </div>
    </nav>
  );
}

export default NavBar;
