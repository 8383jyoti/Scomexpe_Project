import React from 'react';
import './UpcomingEvents.css';

const UpcomingEvents = () => {
  const events = [
    {
      id: 1,
      title: "Papon live in concert",
      venue: "Shanmukhananda Hall : Mumbai",
      description: "papon , one of India's most powerful voices",
      date: "2025-11-23",
      tag: "stage_show",
      ticketLink: "https://in.bookmyshow.com/events/papon-live-in-concert/ET00428020",
      image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800"
    },
    {
      id: 2,
      title: "Palak & Palash Muchhal Live in Concert",
      venue: "Dublin square , Pheonix Marketcity , Mumbai",
      description: "Get Ready for an unforgettable musical evening as the sensational Sibling duo Palak & Palash Muchhal take the stage live",
      date: "2025-11-29",
      tag: "live_show",
      ticketLink: "https://in.bookmyshow.com/events/palak-palash-muchhal-live-in-concert/ET00455059",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800"
    },
    {
      id: 3,
      title: "Hariharan Live in Mumbai",
      venue: "Shanmukhananda Hall : Mumbai",
      description: "At the heart of this unforgettable night is Padma Shri Hariharan a name synonymous with timeless ghazals and musical excellence",
      date: "2025-12-05",
      tag: "stage_show",
      ticketLink: "https://in.bookmyshow.com/events/ek-mehfil-by-the-living-legend-hariharan/ET00453569",
      image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800"
    }
  ];

  return (
    <section className="upcoming-events" id="upcoming">
      <div className="container">
        <h2 className="section-title">Upcoming Events</h2>
        <p className="section-subtitle">
          Discover our carefully curated events featuring world-class artists and unforgettable experiences
        </p>
        
        <div className="events-grid">
          {events.map(event => (
            <div key={event.id} className="event-card">
              <div className="event-image" style={{backgroundImage: `url(${event.image})`}}>
                <div className="event-overlay"></div>
                <div className="event-date">
                  {new Date(event.date).toLocaleDateString('en-US', { 
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit'
                  })}
                </div>
                <button className="view-details-btn">View Details</button>
                <div className="event-tag">{event.tag}</div>
              </div>
              <div className="event-content">
                <h3 className="event-title">{event.title}</h3>
                <p className="event-venue">📍 {event.venue}</p>
                <p className="event-description">{event.description}</p>
                <a href={event.ticketLink} target="_blank" rel="noopener noreferrer" className="btn-tickets">
                  Get Tickets
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;
