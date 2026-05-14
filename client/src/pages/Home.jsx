import React, { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import RegistrationForm from '../components/RegistrationForm';
import { eventAPI } from '../api/apiClient';
import './Home.css';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await eventAPI.getAllEvents();
      setEvents(response.data);
    } catch (err) {
      setError('Failed to load events');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterClick = (event) => {
    setSelectedEvent(event);
  };

  const handleRegistrationSuccess = () => {
    fetchEvents();
    setSelectedEvent(null);
  };

  return (
    <div className="home">
      <header className="header">
        <h1>Event Registration System</h1>
        <p>Discover and register for amazing events</p>
      </header>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading events...</div>
      ) : (
        <div className="events-container">
          {events.length === 0 ? (
            <p className="no-events">No events available</p>
          ) : (
            <div className="events-grid">
              {events.map(event => (
                <EventCard
                  key={event._id}
                  event={event}
                  onRegister={handleRegisterClick}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {selectedEvent && (
        <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button 
              className="close-btn"
              onClick={() => setSelectedEvent(null)}
            >
              ×
            </button>
            <RegistrationForm 
              event={selectedEvent} 
              onSuccess={handleRegistrationSuccess}
            />
          </div>
        </div>
      )}
    </div>
  );
}
