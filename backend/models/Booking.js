const pool = require('../config/db');

class Booking {
  static async getAll() {
    try {
      const [rows] = await pool.query(`
        SELECT b.*, p.name as passenger_name, f.airline_name, f.source, f.destination, 
               f.departure_time, f.arrival_time
        FROM bookings b
        JOIN passengers p ON b.passenger_id = p.passenger_id
        JOIN flights f ON b.flight_id = f.flight_id
        ORDER BY b.booking_id
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const [rows] = await pool.query(`
        SELECT b.*, p.name as passenger_name, f.airline_name, f.source, f.destination, 
               f.departure_time, f.arrival_time
        FROM bookings b
        JOIN passengers p ON b.passenger_id = p.passenger_id
        JOIN flights f ON b.flight_id = f.flight_id
        WHERE b.booking_id = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(booking) {
    try {
      // Generate a unique seat number based on seat type with retry logic
      let seatNumber;
      let attempts = 0;
      const maxAttempts = 50;
      
      do {
        if (booking.seat_type === 'Economy') {
          seatNumber = `${Math.floor(Math.random() * 30) + 10}${String.fromCharCode(65 + Math.floor(Math.random() * 6))}`;
        } else if (booking.seat_type === 'Business') {
          seatNumber = `${Math.floor(Math.random() * 5) + 1}${String.fromCharCode(65 + Math.floor(Math.random() * 6))}`;
        } else if (booking.seat_type === 'Premium') {
          seatNumber = `${Math.floor(Math.random() * 2) + 1}${String.fromCharCode(65 + Math.floor(Math.random() * 6))}`;
        }

        // Check if seat number already exists for this flight
        const [existingSeats] = await pool.query(
          'SELECT seat_number FROM bookings WHERE flight_id = ? AND seat_number = ?',
          [booking.flight_id, seatNumber]
        );

        if (existingSeats.length === 0) {
          break; // Seat is available
        }
        
        attempts++;
      } while (attempts < maxAttempts);

      // If we couldn't find a unique seat after max attempts, throw an error
      if (attempts >= maxAttempts) {
        throw new Error('Unable to generate a unique seat number. Flight may be fully booked.');
      }

      const [result] = await pool.query(
        'INSERT INTO bookings (passenger_id, flight_id, seat_type, seat_number) VALUES (?, ?, ?, ?)',
        [booking.passenger_id, booking.flight_id, booking.seat_type, seatNumber]
      );
      
      return { id: result.insertId, ...booking, seat_number: seatNumber };
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM bookings WHERE booking_id = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getByPassengerId(passengerId) {
    try {
      const [rows] = await pool.query(`
        SELECT b.*, f.airline_name, f.source, f.destination, 
               f.departure_time, f.arrival_time
        FROM bookings b
        JOIN flights f ON b.flight_id = f.flight_id
        WHERE b.passenger_id = ?
        ORDER BY b.booking_id
      `, [passengerId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByFlightId(flightId) {
    try {
      const [rows] = await pool.query(`
        SELECT b.*, p.name as passenger_name
        FROM bookings b
        JOIN passengers p ON b.passenger_id = p.passenger_id
        WHERE b.flight_id = ?
        ORDER BY b.booking_id
      `, [flightId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Booking;