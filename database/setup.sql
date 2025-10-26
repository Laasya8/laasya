-- Create database
CREATE DATABASE IF NOT EXISTS flight_scheduling_system;
USE flight_scheduling_system;

-- Create Passenger Table
CREATE TABLE IF NOT EXISTS passengers (
    passenger_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    gender VARCHAR(10) NOT NULL,
    contact_number VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Flight Table
CREATE TABLE IF NOT EXISTS flights (
    flight_id INT AUTO_INCREMENT PRIMARY KEY,
    airline_name VARCHAR(100) NOT NULL,
    source VARCHAR(100) NOT NULL,
    destination VARCHAR(100) NOT NULL,
    departure_time DATETIME NOT NULL,
    arrival_time DATETIME NOT NULL,
    economy_seats INT NOT NULL DEFAULT 100,
    business_seats INT NOT NULL DEFAULT 50,
    premium_seats INT NOT NULL DEFAULT 20,
    economy_price DECIMAL(10, 2) NOT NULL DEFAULT 500.00,
    business_price DECIMAL(10, 2) NOT NULL DEFAULT 1200.00,
    premium_price DECIMAL(10, 2) NOT NULL DEFAULT 2000.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Schedule/Booking Table
CREATE TABLE IF NOT EXISTS bookings (
    booking_id INT AUTO_INCREMENT PRIMARY KEY,
    passenger_id INT NOT NULL,
    flight_id INT NOT NULL,
    seat_type ENUM('Economy', 'Business', 'Premium') NOT NULL,
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    seat_number VARCHAR(10) NOT NULL,
    FOREIGN KEY (passenger_id) REFERENCES passengers(passenger_id) ON DELETE CASCADE,
    FOREIGN KEY (flight_id) REFERENCES flights(flight_id) ON DELETE CASCADE,
    UNIQUE KEY (flight_id, seat_number)
);

-- Create Trigger to automatically reduce available seats when a booking is made
DELIMITER //
CREATE TRIGGER after_booking_insert
AFTER INSERT ON bookings
FOR EACH ROW
BEGIN
    IF NEW.seat_type = 'Economy' THEN
        UPDATE flights SET economy_seats = economy_seats - 1 WHERE flight_id = NEW.flight_id;
    ELSEIF NEW.seat_type = 'Business' THEN
        UPDATE flights SET business_seats = business_seats - 1 WHERE flight_id = NEW.flight_id;
    ELSEIF NEW.seat_type = 'Premium' THEN
        UPDATE flights SET premium_seats = premium_seats - 1 WHERE flight_id = NEW.flight_id;
    END IF;
END//
DELIMITER ;

-- Create Trigger to restore seats when a booking is deleted
DELIMITER //
CREATE TRIGGER after_booking_delete
AFTER DELETE ON bookings
FOR EACH ROW
BEGIN
    IF OLD.seat_type = 'Economy' THEN
        UPDATE flights SET economy_seats = economy_seats + 1 WHERE flight_id = OLD.flight_id;
    ELSEIF OLD.seat_type = 'Business' THEN
        UPDATE flights SET business_seats = business_seats + 1 WHERE flight_id = OLD.flight_id;
    ELSEIF OLD.seat_type = 'Premium' THEN
        UPDATE flights SET premium_seats = premium_seats + 1 WHERE flight_id = OLD.flight_id;
    END IF;
END//
DELIMITER ;

-- Create Trigger to prevent overbooking
DELIMITER //
CREATE TRIGGER before_booking_insert
BEFORE INSERT ON bookings
FOR EACH ROW
BEGIN
    DECLARE available_seats INT;
    
    IF NEW.seat_type = 'Economy' THEN
        SELECT economy_seats INTO available_seats FROM flights WHERE flight_id = NEW.flight_id;
        IF available_seats <= 0 THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'No Economy seats available for this flight';
        END IF;
    ELSEIF NEW.seat_type = 'Business' THEN
        SELECT business_seats INTO available_seats FROM flights WHERE flight_id = NEW.flight_id;
        IF available_seats <= 0 THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'No Business seats available for this flight';
        END IF;
    ELSEIF NEW.seat_type = 'Premium' THEN
        SELECT premium_seats INTO available_seats FROM flights WHERE flight_id = NEW.flight_id;
        IF available_seats <= 0 THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'No Premium seats available for this flight';
        END IF;
    END IF;
END//
DELIMITER ;