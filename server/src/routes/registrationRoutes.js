import express from 'express';
import Registration from '../models/Registration.js';
import Event from '../models/Event.js';

const router = express.Router();

// Get all registrations
router.get('/', async (req, res) => {
  try {
    const registrations = await Registration.find().populate('eventId');
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get registrations for specific event
router.get('/event/:eventId', async (req, res) => {
  try {
    const registrations = await Registration.find({ eventId: req.params.eventId });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Register for event
router.post('/', async (req, res) => {
  try {
    const event = await Event.findById(req.body.eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.registeredCount >= event.capacity) {
      return res.status(400).json({ message: 'Event is full' });
    }

    const registration = new Registration({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      phone: req.body.phone,
      eventId: req.body.eventId,
    });

    const newRegistration = await registration.save();
    
    // Update event registered count
    event.registeredCount += 1;
    await event.save();

    res.status(201).json(newRegistration);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete registration
router.delete('/:id', async (req, res) => {
  try {
    const registration = await Registration.findByIdAndDelete(req.params.id);
    if (!registration) return res.status(404).json({ message: 'Registration not found' });

    // Update event registered count
    const event = await Event.findById(registration.eventId);
    if (event && event.registeredCount > 0) {
      event.registeredCount -= 1;
      await event.save();
    }

    res.json({ message: 'Registration deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
