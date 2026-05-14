# Event Registration System

A simple online event registration system built with MERN stack.

## Features

- Browse upcoming events
- Register for events with your details
- View event capacity and availability
- Real-time registration count updates
- Responsive design

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Express.js + Node.js
- **Database**: MongoDB
- **API**: RESTful API

## Project Structure

```
Event-Registration/
├── server/                 # Backend
│   ├── src/
│   │   ├── config/        # Database config
│   │   ├── models/        # Mongoose models (Event, Registration)
│   │   ├── routes/        # API routes
│   │   └── index.js       # Express server
│   ├── .env               # Environment variables
│   └── package.json
├── client/                # Frontend
│   ├── src/
│   │   ├── api/          # API client
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Installation

### Backend Setup
```bash
cd server
npm install
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`
The backend API will be available at `http://localhost:5007`

## API Endpoints

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event
- `PATCH /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Registrations
- `GET /api/registrations` - Get all registrations
- `GET /api/registrations/event/:eventId` - Get registrations for event
- `POST /api/registrations` - Register for event
- `DELETE /api/registrations/:id` - Cancel registration

## Environment Variables

### Server (.env)
```
PORT=5007
MONGODB_URI=mongodb+srv://123456789:123456789_987654321@studentrecords.o1opu8e.mongodb.net/event-registration
FRONTEND_URL=http://localhost:5173
```

## Usage

1. Start the backend server
2. Start the frontend development server
3. Browse to `http://localhost:5173`
4. Create events (you'll need to add admin functionality or use API directly)
5. Register for events by filling out the registration form

## Notes

- The database is automatically created in your MongoDB cluster
- The `event-registration` database will be created when the server connects
- Registrations are validated to ensure event capacity is not exceeded
