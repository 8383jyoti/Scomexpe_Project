import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sachin",
      role: "Festival Attendee",
      avatar: "S",
      text: "PULSE Festival was life-changing! The production quality was unlike anything I've experienced before. The sound was perfect and the visual elements were mind-blowing.",
      rating: 5
    },
    {
      id: 2,
      name: "Suraj K.",
      role: "Club Regular",
      avatar: "S",
      text: "I've been to countless events, but SCOM consistently delivers the best experiences. The attention to detail, from sound quality to lighting design, is unmatched.",
      rating: 5
    },
    {
      id: 3,
      name: "Murgesh",
      role: "Music Producer",
      avatar: "M",
      text: "As an artist, I appreciate how SCOM treats both performers and attendees. Their events create the perfect atmosphere for musical connection and expression.",
      rating: 5
    }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">What People Say</h2>
        <p className="section-subtitle">
          Hear from those who have experienced our events firsthand
        </p>

        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar">{testimonial.avatar}</div>
                <div className="testimonial-info">
                  <h4 className="testimonial-name">{testimonial.name}</h4>
                  <p className="testimonial-role">{testimonial.role}</p>
                </div>
              </div>
              <div className="rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
