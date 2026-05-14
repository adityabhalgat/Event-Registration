// Sample event data to populate the database
// Send POST request to http://localhost:5007/api/events with this data

const sampleEvents = [
  {
    "title": "Tech Conference 2026",
    "description": "Join us for an amazing tech conference with industry experts discussing the latest in web development, AI, and cloud technologies.",
    "date": "2026-06-15",
    "time": "09:00 AM",
    "location": "Convention Center, New York",
    "capacity": 500,
    "image": "https://via.placeholder.com/400x200?text=Tech+Conference"
  },
  {
    "title": "Web Development Workshop",
    "description": "Hands-on workshop covering React, Node.js, and MongoDB. Perfect for beginners and intermediate developers.",
    "date": "2026-05-20",
    "time": "02:00 PM",
    "location": "Tech Hub, San Francisco",
    "capacity": 50,
    "image": "https://via.placeholder.com/400x200?text=Web+Dev+Workshop"
  },
  {
    "title": "Startup Networking Event",
    "description": "Meet and network with founders, investors, and innovators. Great opportunity to find co-founders or pitch your idea.",
    "date": "2026-05-25",
    "time": "06:00 PM",
    "location": "Innovation Park, Seattle",
    "capacity": 200,
    "image": "https://via.placeholder.com/400x200?text=Networking+Event"
  },
  {
    "title": "Data Science Seminar",
    "description": "Learn about machine learning, data analytics, and AI applications in business.",
    "date": "2026-06-01",
    "time": "10:00 AM",
    "location": "University Hall, Boston",
    "capacity": 150,
    "image": "https://via.placeholder.com/400x200?text=Data+Science"
  },
  {
    "title": "Cloud Architecture Workshop",
    "description": "Deep dive into AWS, Azure, and GCP. Learn best practices for scalable cloud solutions.",
    "date": "2026-06-10",
    "time": "01:00 PM",
    "location": "Tech Park, Austin",
    "capacity": 100,
    "image": "https://via.placeholder.com/400x200?text=Cloud+Architecture"
  }
];

// How to populate:
// 1. Start the backend server (npm run dev)
// 2. Use Postman or curl to send POST requests with each event
// 3. Or modify the backend to include this seed data in a seed route
