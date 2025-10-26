const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// Get all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.getAll();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get booking by ID
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.getById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get bookings by passenger ID
router.get('/passenger/:id', async (req, res) => {
  try {
    const bookings = await Booking.getByPassengerId(req.params.id);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get bookings by flight ID
router.get('/flight/:id', async (req, res) => {
  try {
    const bookings = await Booking.getByFlightId(req.params.id);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new booking
router.post('/', async (req, res) => {
  try {
    // Validate required fields
    const { passenger_id, flight_id, seat_type } = req.body;
    
    if (!passenger_id || !flight_id || !seat_type) {
      return res.status(400).json({ 
        message: 'Missing required fields: passenger_id, flight_id, and seat_type are required' 
      });
    }

    // Validate seat type
    const validSeatTypes = ['Economy', 'Business', 'Premium'];
    if (!validSeatTypes.includes(seat_type)) {
      return res.status(400).json({ 
        message: 'Invalid seat type. Must be one of: Economy, Business, Premium' 
      });
    }

    const newBooking = await Booking.create(req.body);
    res.status(201).json(newBooking);
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(400).json({ message: error.message || 'Failed to create booking' });
  }
});

// Delete a booking
router.delete('/:id', async (req, res) => {
  try {
    const success = await Booking.delete(req.params.id);
    if (!success) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;