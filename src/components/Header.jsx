import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>SCOM Experiences</h1>
          <p className="tagline">Music & Nightlife Events</p>
        </div>
        
        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
          <a href="#home">HOME</a>
          <a href="#upcoming">UPCOMING SHOWS</a>
          <a href="#about">ABOUT US</a>
          <a href="#contact">CONTACT US</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
