import React from "react";
import { NavLink } from "react-router-dom";  
import "../styles/NavBar.css";          

export default function Navbar() {
  return (
    <nav className="Navbar">
      <ul className="nav-links">
        <li>
            <NavLink
                to="/"
                className={({ isActive})=>(isActive ? 'active':'')}
                >
                  Accueil
            </NavLink>
        </li>
        <li>
          <NavLink
            to="/Weather"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Weather
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/About"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            À propos
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}