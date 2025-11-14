import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>About</NavLink>
      <NavLink to="/items" className={({ isActive }) => isActive ? "active-link" : ""}>Characters</NavLink>
      <NavLink to="/login" className={({ isActive }) => isActive ? "active-link" : ""}>Login</NavLink>
    </nav>
  );
};

export default NavBar;
