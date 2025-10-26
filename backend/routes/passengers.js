const express = require('express');
const router = express.Router();
const Passenger = require('../models/Passenger');

// Get all passengers
router.get('/', async (req, res) => {
  try {
    const passengers = await Passenger.getAll();
    res.json(passengers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get passenger by ID
router.get('/:id', async (req, res) => {
  try {
    const passenger = await Passenger.getById(req.params.id);
    if (!passenger) {
      return res.status(404).json({ message: 'Passenger not found' });
    }
    res.json(passenger);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new passenger
router.post('/', async (req, res) => {
  try {
    // Validate required fields
    const { name, age, gender, contact_number } = req.body;
    
    if (!name || !age || !gender || !contact_number) {
      return res.status(400).json({ 
        message: 'Missing required fields: name, age, gender, and contact_number are required' 
      });
    }

    // Validate age
    if (age < 0 || age > 120) {
      return res.status(400).json({ message: 'Invalid age. Must be between 0 and 120' });
    }

    // Validate gender
    const validGenders = ['Male', 'Female', 'Other'];
    if (!validGenders.includes(gender)) {
      return res.status(400).json({ 
        message: 'Invalid gender. Must be one of: Male, Female, Other' 
      });
    }

    const newPassenger = await Passenger.create(req.body);
    res.status(201).json(newPassenger);
  } catch (error) {
    console.error('Error creating passenger:', error);
    res.status(400).json({ message: error.message || 'Failed to create passenger' });
  }
});

// Update a passenger
router.put('/:id', async (req, res) => {
  try {
    const { name, age, gender, contact_number } = req.body;
    
    if (!name || !age || !gender || !contact_number) {
      return res.status(400).json({ 
        message: 'Missing required fields: name, age, gender, and contact_number are required' 
      });
    }

    if (age < 0 || age > 120) {
      return res.status(400).json({ message: 'Invalid age. Must be between 0 and 120' });
    }

    const validGenders = ['Male', 'Female', 'Other'];
    if (!validGenders.includes(gender)) {
      return res.status(400).json({ 
        message: 'Invalid gender. Must be one of: Male, Female, Other' 
      });
    }

    const success = await Passenger.update(req.params.id, req.body);
    if (!success) {
      return res.status(404).json({ message: 'Passenger not found' });
    }
    res.json({ message: 'Passenger updated successfully' });
  } catch (error) {
    console.error('Error updating passenger:', error);
    res.status(400).json({ message: error.message || 'Failed to update passenger' });
  }
});

// Delete a passenger
router.delete('/:id', async (req, res) => {
  try {
    const success = await Passenger.delete(req.params.id);
    if (!success) {
      return res.status(404).json({ message: 'Passenger not found' });
    }
    res.json({ message: 'Passenger deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;