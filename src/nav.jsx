

import './style.css'
import React from 'react';
import { Link } from 'react-router-dom';


const Nav = () => {
  const toggleMenu = () => {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">🌾 Farmaul</div>
        <ul className="nav-links" id="navLinks">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/Registration">Registration</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/profit-loss">Profit/Loss Calc</Link></li>
          <li><Link to="/suggestions">Suggestions</Link></li>
        </ul>
        <div className="menu-icon" onClick={toggleMenu}>☰</div>
      </nav>
    </>
  );
};



export default Nav