import React from 'react';
import './EventCard.css';

export default function EventCard({ event, onRegister }) {
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const spotsAvailable = event.capacity - event.registeredCount;
  const isFull = spotsAvailable <= 0;

  return (
    <div className="event-card">
      {event.image && <img src={event.image} alt={event.title} className="event-image" />}
      <div className="event-content">
        <h3>{event.title}</h3>
        <p className="event-description">{event.description}</p>
        
        <div className="event-details">
          <p><strong>Date:</strong> {formattedDate}</p>
          <p><strong>Time:</strong> {event.time}</p>
          <p><strong>Location:</strong> {event.location}</p>
          <p><strong>Capacity:</strong> {event.registeredCount}/{event.capacity}</p>
        </div>

        <div className="event-footer">
          {isFull ? (
            <p className="full-badge">Event Full</p>
          ) : (
            <>
              <p className="spots-available">{spotsAvailable} spots available</p>
              <button 
                className="register-btn"
                onClick={() => onRegister(event)}
              >
                Register Now
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
