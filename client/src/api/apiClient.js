import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const eventAPI = {
  getAllEvents: () => axios.get(`${API_BASE_URL}/events`),
  getEventById: (id) => axios.get(`${API_BASE_URL}/events/${id}`),
  createEvent: (data) => axios.post(`${API_BASE_URL}/events`, data),
  updateEvent: (id, data) => axios.patch(`${API_BASE_URL}/events/${id}`, data),
  deleteEvent: (id) => axios.delete(`${API_BASE_URL}/events/${id}`),
};

export const registrationAPI = {
  getAllRegistrations: () => axios.get(`${API_BASE_URL}/registrations`),
  getEventRegistrations: (eventId) => axios.get(`${API_BASE_URL}/registrations/event/${eventId}`),
  registerForEvent: (data) => axios.post(`${API_BASE_URL}/registrations`, data),
  deleteRegistration: (id) => axios.delete(`${API_BASE_URL}/registrations/${id}`),
};
