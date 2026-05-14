import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Event from './models/Event.js';

dotenv.config();

const sampleEvents = [
  {
    title: 'Tech Conference 2026',
    description: 'Join us for an amazing tech conference with industry experts discussing the latest in web development, AI, and cloud technologies.',
    date: new Date('2026-06-15'),
    time: '09:00 AM',
    location: 'Convention Center, New York',
    capacity: 500,
    image: 'https://via.placeholder.com/400x200?text=Tech+Conference',
  },
  {
    title: 'Web Development Workshop',
    description: 'Hands-on workshop covering React, Node.js, and MongoDB. Perfect for beginners and intermediate developers.',
    date: new Date('2026-05-20'),
    time: '02:00 PM',
    location: 'Tech Hub, San Francisco',
    capacity: 50,
    image: 'https://via.placeholder.com/400x200?text=Web+Dev+Workshop',
  },
  {
    title: 'Startup Networking Event',
    description: 'Meet and network with founders, investors, and innovators. Great opportunity to find co-founders or pitch your idea.',
    date: new Date('2026-05-25'),
    time: '06:00 PM',
    location: 'Innovation Park, Seattle',
    capacity: 200,
    image: 'https://via.placeholder.com/400x200?text=Networking+Event',
  },
  {
    title: 'Data Science Seminar',
    description: 'Learn about machine learning, data analytics, and AI applications in business.',
    date: new Date('2026-06-01'),
    time: '10:00 AM',
    location: 'University Hall, Boston',
    capacity: 150,
    image: 'https://via.placeholder.com/400x200?text=Data+Science',
  },
  {
    title: 'Cloud Architecture Workshop',
    description: 'Deep dive into AWS, Azure, and GCP. Learn best practices for scalable cloud solutions.',
    date: new Date('2026-06-10'),
    time: '01:00 PM',
    location: 'Tech Park, Austin',
    capacity: 100,
    image: 'https://via.placeholder.com/400x200?text=Cloud+Architecture',
  },
  {
    title: 'JavaScript Masterclass',
    description: 'Advanced JavaScript concepts including async/await, closures, and modern ES6+ features.',
    date: new Date('2026-05-30'),
    time: '03:00 PM',
    location: 'Online',
    capacity: 300,
    image: 'https://via.placeholder.com/400x200?text=JavaScript+Masterclass',
  },
  {
    title: 'DevOps & CI/CD Pipeline',
    description: 'Learn how to set up automated deployment pipelines and containerization with Docker and Kubernetes.',
    date: new Date('2026-06-05'),
    time: '11:00 AM',
    location: 'Tech Center, Chicago',
    capacity: 80,
    image: 'https://via.placeholder.com/400x200?text=DevOps',
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing events
    await Event.deleteMany({});
    console.log('Cleared existing events');

    // Insert sample events
    const insertedEvents = await Event.insertMany(sampleEvents);
    console.log(`✅ Successfully seeded ${insertedEvents.length} events`);

    // Display inserted events
    console.log('\nSeeded Events:');
    insertedEvents.forEach((event, index) => {
      console.log(`${index + 1}. ${event.title} (Capacity: ${event.capacity})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
