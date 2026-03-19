import React from "react";
import "./Fallback.css";

const Fallback = () => (
  <div className="fallback-container">
    <div className="spinner"></div>
    <h2>Loading...</h2>
    <p>Please wait while we fetch your data.</p>
  </div>
);

export default Fallback;
