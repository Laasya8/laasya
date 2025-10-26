const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');

// Get all flights
router.get('/', async (req, res) => {
  try {
    const flights = await Flight.getAll();
    res.json(flights);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get flight by ID
router.get('/:id', async (req, res) => {
  try {
    const flight = await Flight.getById(req.params.id);
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }
    res.json(flight);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get available seats for a flight
router.get('/:id/seats', async (req, res) => {
  try {
    const seats = await Flight.getAvailableSeats(req.params.id);
    if (!seats) {
      return res.status(404).json({ message: 'Flight not found' });
    }
    res.json(seats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new flight
router.post('/', async (req, res) => {
  try {
    // Validate required fields
    const { airline_name, source, destination, departure_time, arrival_time } = req.body;
    
    if (!airline_name || !source || !destination || !departure_time || !arrival_time) {
      return res.status(400).json({ 
        message: 'Missing required fields: airline_name, source, destination, departure_time, and arrival_time are required' 
      });
    }

    // Validate dates
    const departure = new Date(departure_time);
    const arrival = new Date(arrival_time);
    
    if (isNaN(departure.getTime()) || isNaN(arrival.getTime())) {
      return res.status(400).json({ message: 'Invalid date format' });
    }

    if (arrival <= departure) {
      return res.status(400).json({ message: 'Arrival time must be after departure time' });
    }

    const newFlight = await Flight.create(req.body);
    res.status(201).json(newFlight);
  } catch (error) {
    console.error('Error creating flight:', error);
    res.status(400).json({ message: error.message || 'Failed to create flight' });
  }
});

// Update a flight
router.put('/:id', async (req, res) => {
  try {
    const { airline_name, source, destination, departure_time, arrival_time } = req.body;
    
    if (!airline_name || !source || !destination || !departure_time || !arrival_time) {
      return res.status(400).json({ 
        message: 'Missing required fields: airline_name, source, destination, departure_time, and arrival_time are required' 
      });
    }

    const departure = new Date(departure_time);
    const arrival = new Date(arrival_time);
    
    if (isNaN(departure.getTime()) || isNaN(arrival.getTime())) {
      return res.status(400).json({ message: 'Invalid date format' });
    }

    if (arrival <= departure) {
      return res.status(400).json({ message: 'Arrival time must be after departure time' });
    }

    const success = await Flight.update(req.params.id, req.body);
    if (!success) {
      return res.status(404).json({ message: 'Flight not found' });
    }
    res.json({ message: 'Flight updated successfully' });
  } catch (error) {
    console.error('Error updating flight:', error);
    res.status(400).json({ message: error.message || 'Failed to update flight' });
  }
});

// Delete a flight
router.delete('/:id', async (req, res) => {
  try {
    const success = await Flight.delete(req.params.id);
    if (!success) {
      return res.status(404).json({ message: 'Flight not found' });
    }
    res.json({ message: 'Flight deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;