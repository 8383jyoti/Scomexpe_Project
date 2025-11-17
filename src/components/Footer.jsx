import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <div className="footer-section">
          <h3>SCOM Experiences</h3>
          <p>Music & Nightlife Events</p>
          <p className="footer-description">
            Creating unforgettable experiences through world-class concerts and events.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#upcoming">Upcoming Shows</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Connect With Us</h4>
          <div className="social-links">
            <a href="https://facebook.com" className="social-icon" target="_blank" rel="noopener noreferrer">📘</a>
            <a href="https://instagram.com" className="social-icon" target="_blank" rel="noopener noreferrer">📷</a>
            <a href="https://twitter.com" className="social-icon" target="_blank" rel="noopener noreferrer">🐦</a>
            <a href="https://youtube.com" className="social-icon" target="_blank" rel="noopener noreferrer">▶️</a>
          </div>
          <p className="contact-info">
            📧 info@scomexp.com<br/>
            📞 +91 XXX XXX XXXX
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 SCOM Experiences. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
