import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const images = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
      alt: "Concert crowd"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800",
      alt: "DJ performance"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800",
      alt: "Live band"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800",
      alt: "Festival lights"
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800",
      alt: "Stage setup"
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800",
      alt: "Crowd energy"
    }
  ];

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2 className="section-title">Event Gallery</h2>
        <p className="section-subtitle">
          Glimpses of unforgettable moments from our past events
        </p>

        <div className="gallery-grid">
          {images.map(image => (
            <div key={image.id} className="gallery-image">
              <img src={image.url} alt={image.alt} />
              <div className="gallery-overlay">
                <span className="gallery-icon">🔍</span>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-cta">
          <a href="#gallery" className="btn-view-more">View Full Gallery</a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
