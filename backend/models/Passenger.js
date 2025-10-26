const pool = require('../config/db');

class Passenger {
  static async getAll() {
    try {
      const [rows] = await pool.query('SELECT * FROM passengers ORDER BY passenger_id');
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const [rows] = await pool.query('SELECT * FROM passengers WHERE passenger_id = ?', [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(passenger) {
    try {
      const [result] = await pool.query(
        'INSERT INTO passengers (name, age, gender, contact_number) VALUES (?, ?, ?, ?)',
        [passenger.name, passenger.age, passenger.gender, passenger.contact_number]
      );
      return { id: result.insertId, ...passenger };
    } catch (error) {
      throw error;
    }
  }

  static async update(id, passenger) {
    try {
      const [result] = await pool.query(
        'UPDATE passengers SET name = ?, age = ?, gender = ?, contact_number = ? WHERE passenger_id = ?',
        [passenger.name, passenger.age, passenger.gender, passenger.contact_number, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM passengers WHERE passenger_id = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Passenger;