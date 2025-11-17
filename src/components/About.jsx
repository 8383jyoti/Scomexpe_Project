import React from 'react';
import './About.css';

const About = () => {
  const features = [
    {
      id: 1,
      title: "Curated Lineups",
      description: "Carefully selected artists that represent the best in electronic music",
      icon: "🎵"
    },
    {
      id: 2,
      title: "Immersive Design",
      description: "Stunning visual productions that transform ordinary spaces",
      icon: "✨"
    },
    {
      id: 3,
      title: "World-Class Production",
      description: "State-of-the-art sound and lighting systems for the best experience",
      icon: "🎭"
    },
    {
      id: 4,
      title: "Unforgettable Moments",
      description: "Creating memories that last a lifetime through exceptional events",
      icon: "🌟"
    }
  ];

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-header">
          <h2 className="section-title">About SCOM Experiences</h2>
          <p className="about-description">
            We are a dynamic concert and event management company dedicated to creating unforgettable experiences. 
            With a passion for live entertainment and precision planning, we specialize in managing concerts, festivals, 
            corporate events, and private gatherings of all scales. From concept to execution, our team handles every 
            detail — artist booking, logistics, production, marketing, and on-site coordination — ensuring seamless, 
            high-impact events. Backed by industry expertise and a strong network, we bring creative vision and 
            operational excellence together. Whether it's an intimate showcase or a large-scale festival, we deliver 
            events that leave lasting impressions and exceed expectations every time.
          </p>
        </div>

        <div className="features-grid">
          {features.map(feature => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="about-gallery">
          <div className="gallery-item" style={{backgroundImage: "url('https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800')"}}></div>
          <div className="gallery-item" style={{backgroundImage: "url('https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800')"}}></div>
          <div className="gallery-item" style={{backgroundImage: "url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800')"}}></div>
          <div className="gallery-item" style={{backgroundImage: "url('https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800')"}}></div>
        </div>
      </div>
    </section>
  );
};

export default About;
