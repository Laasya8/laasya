const pool = require('../config/db');

class Flight {
  static async getAll() {
    try {
      const [rows] = await pool.query('SELECT * FROM flights ORDER BY flight_id');
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const [rows] = await pool.query('SELECT * FROM flights WHERE flight_id = ?', [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(flight) {
    try {
      const [result] = await pool.query(
        'INSERT INTO flights (airline_name, source, destination, departure_time, arrival_time, economy_seats, business_seats, premium_seats, economy_price, business_price, premium_price) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          flight.airline_name,
          flight.source,
          flight.destination,
          flight.departure_time,
          flight.arrival_time,
          flight.economy_seats || 100,
          flight.business_seats || 50,
          flight.premium_seats || 20,
          flight.economy_price || 500.00,
          flight.business_price || 1200.00,
          flight.premium_price || 2000.00
        ]
      );
      return { id: result.insertId, ...flight };
    } catch (error) {
      throw error;
    }
  }

  static async update(id, flight) {
    try {
      const [result] = await pool.query(
        'UPDATE flights SET airline_name = ?, source = ?, destination = ?, departure_time = ?, arrival_time = ?, economy_seats = ?, business_seats = ?, premium_seats = ?, economy_price = ?, business_price = ?, premium_price = ? WHERE flight_id = ?',
        [
          flight.airline_name,
          flight.source,
          flight.destination,
          flight.departure_time,
          flight.arrival_time,
          flight.economy_seats,
          flight.business_seats,
          flight.premium_seats,
          flight.economy_price,
          flight.business_price,
          flight.premium_price,
          id
        ]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM flights WHERE flight_id = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getAvailableSeats(flightId) {
    try {
      const [rows] = await pool.query(
        'SELECT economy_seats, business_seats, premium_seats FROM flights WHERE flight_id = ?',
        [flightId]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Flight;