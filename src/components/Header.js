// src/components/Header.js
import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';

const Header = () => (
  <header className="header">
    <div>
      <h1 className="logo">Rama Enterprises</h1>
      <h4>Our expertiese, your joy</h4>
    </div>
    <nav>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/contactForm">Contact Form</Link></li>
      </ul>
    </nav>
  </header>
);

export default Header;
