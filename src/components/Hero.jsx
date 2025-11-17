import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Experience The Beat</h1>
        <p className="hero-subtitle">
          Unforgettable Music And Nightlife Events That Push The Boundaries Of Entertainment
        </p>
        <div className="hero-buttons">
          <a href="#upcoming" className="btn btn-primary">Upcoming Events</a>
          <a href="#contact" className="btn btn-secondary">Join Our Community</a>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
};

export default Hero;
