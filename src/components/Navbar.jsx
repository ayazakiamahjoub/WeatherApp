import React from "react";
import { Link } from "react-router-dom";  
import "../styles/NavBar.css";   


export default function Navbar() {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/Weather">Weather</Link></li>
        <li><Link to="/About">À propos</Link></li>
        <li><Link to="/Auth">S'authentifier</Link></li>
      </ul>
    </nav>
  );
}
