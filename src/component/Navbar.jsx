import { useState } from "react";
import { Link } from "react-router-dom";
// import "./Navbar.css"; // optional for separate navbar styles

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">KrishiFarmakul</div>
      <ul className={isOpen ? "nav-links show" : "nav-links"}>
        <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setIsOpen(false)}>About</Link></li>
        <li><Link to="/features" onClick={() => setIsOpen(false)}>Features</Link></li>
        <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
        <li><Link to="/login" onClick={() => setIsOpen(false)}>Login</Link></li>
      </ul>
      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        &#9776;
      </div>
    </nav>
  );
}
