// src/components/Header.js
import React, { useState, useRef, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";  
import { useNavigate } from "react-router-dom";  
import "./Header.css";

export default function Header({
  searchTerm,
  setSearchTerm,
  categories,
  selectedCategory,
  setSelectedCategory,
}) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef();
  const { isLoggedIn, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // ✅ close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = () => {
    console.log("Search triggered:", searchTerm);
  };

  return (
    <>
      {/* Top header */}
      <header className="header">
        <div className="header-logo" onClick={() => navigate("/products")}>
          <span role="img" aria-label="cart">🛒</span> My Grocery
        </div>

        {/* Search */}
        <div className="header-search">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button onClick={handleSearch}>🔍</button>
        </div>

        {/* Right side */}
        <div className="header-right" ref={dropdownRef}>
          {/* Category Dropdown */}
          <div className="dropdown">
            <button
              className="header-btn"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              Category ⬇
            </button>
            {showDropdown && (
              <div className="dropdown-menu">
                {categories.map((cat) => (
                  <span
                    key={cat}
                    className={`dropdown-item ${
                      selectedCategory === cat ? "active" : ""
                    }`}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setShowDropdown(false);
                    }}
                  >
                    {cat}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* ✅ Always show Admin button if logged in */}
          {isLoggedIn && (
            <button className="header-btn" onClick={() => navigate("/admin")}>
              Admin
            </button>
          )}

          {!isLoggedIn ? (
            <button className="header-btn" onClick={() => navigate("/login")}>
              Login
            </button>
          ) : (
            <button className="header-btn" onClick={logout}>
              Logout
            </button>
          )}
        </div>
      </header>
    </>
  );
}
