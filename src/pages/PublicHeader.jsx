import React from "react";
import { Link } from "react-router-dom";
import "./pmhome.css";

// Shared header for /home and /privacy. Must render inside an element with class "pm".
const PublicHeader = ({ onHome = false }) => (
  <header className="bar">
    <div className="shell navbar">
      <Link className="logo" to="/home" aria-label="Pidmetric home">
        <img src="/logo.png" alt="Pidmetric" style={{ height: 48, width: "auto" }} />
      </Link>
      <nav className="navlinks" aria-label="Main navigation">
        
        <Link to="/home">Home</Link>
        <Link to="/privacy">Privacy policy</Link>
        <Link to="/">Login</Link>
      </nav>
    </div>
  </header>
);

export default PublicHeader;
