# Quick Start Guide

## Setup Instructions

### 1. Install Dependencies

From the project root:
```bash
npm run install:all
```

Or install separately:
```bash
cd server && npm install
cd ../client && npm install
```

### 2. Start the Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Server runs on `http://localhost:5007`

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
Frontend runs on `http://localhost:5173`

### 3. Populate Database with Sample Events

Open Postman or use curl to create sample events:

```bash
curl -X POST http://localhost:5007/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Tech Conference 2026",
    "description": "Join us for an amazing tech conference",
    "date": "2026-06-15",
    "time": "09:00 AM",
    "location": "Convention Center, New York",
    "capacity": 500
  }'
```

Or check `SAMPLE_EVENTS.js` for sample data.

### 4. Start Registering!

1. Open http://localhost:5173 in your browser
2. Browse available events
3. Click "Register Now" on any event
4. Fill in your details
5. Submit to register

## Verification

- ✅ Check MongoDB Connection: `GET http://localhost:5007/health`
- ✅ View all events: `GET http://localhost:5007/api/events`
- ✅ View registrations: `GET http://localhost:5007/api/registrations`

## MongoDB Connection

The connection string is configured in `server/.env`:
```
MONGODB_URI=mongodb+srv://123456789:123456789_987654321@studentrecords.o1opu8e.mongodb.net/event-registration
```

Database name: `event-registration`

## Features

✅ View all events
✅ Register for events
✅ Real-time capacity tracking
✅ Event details display
✅ Responsive design
✅ Form validation
✅ Success/error messages

## API Documentation

### Events Endpoints
- `GET /api/events` - List all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create new event (admin)
- `PATCH /api/events/:id` - Update event (admin)
- `DELETE /api/events/:id` - Delete event (admin)

### Registration Endpoints
- `GET /api/registrations` - List all registrations
- `GET /api/registrations/event/:eventId` - Get event registrations
- `POST /api/registrations` - Register for event
- `DELETE /api/registrations/:id` - Cancel registration

## Troubleshooting

**MongoDB Connection Failed?**
- Check internet connection
- Verify connection string in .env
- Make sure IP is whitelisted in MongoDB Atlas

**CORS Error?**
- Ensure backend is running on port 5007
- Ensure frontend is running on port 5173
- Check FRONTEND_URL in .env matches frontend port

**Port Already in Use?**
- Change PORT in server/.env
- Update proxy in client/vite.config.js to match new port
