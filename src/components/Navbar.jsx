import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
        <div className="logo">NutriAI</div>
      <ul className="nav-links">
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/signup">Signup</Link></li>
        <li><Link to="/">AI System</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;









