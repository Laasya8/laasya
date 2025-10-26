USE flight_scheduling_system;

-- Insert sample passengers
INSERT INTO passengers (name, age, gender, contact_number) VALUES
('John Doe', 35, 'Male', '1234567890'),
('Jane Smith', 28, 'Female', '9876543210'),
('Robert Johnson', 42, 'Male', '5551234567'),
('Emily Davis', 31, 'Female', '7778889999'),
('Michael Wilson', 29, 'Male', '3334445555');

-- Insert sample flights
INSERT INTO flights (airline_name, source, destination, departure_time, arrival_time) VALUES
('Airways International', 'New York', 'Los Angeles', '2023-11-15 08:00:00', '2023-11-15 11:30:00'),
('Global Airlines', 'Chicago', 'Miami', '2023-11-16 10:00:00', '2023-11-16 14:00:00'),
('SkyLink Airways', 'San Francisco', 'Seattle', '2023-11-17 09:30:00', '2023-11-17 11:15:00'),
('Pacific Wings', 'Boston', 'Denver', '2023-11-18 07:45:00', '2023-11-18 11:00:00'),
('Continental Express', 'Dallas', 'Phoenix', '2023-11-19 12:15:00', '2023-11-19 14:30:00');

-- Insert sample bookings
INSERT INTO bookings (passenger_id, flight_id, seat_type, seat_number) VALUES
(1, 1, 'Economy', '12A'),
(2, 1, 'Business', '5B'),
(3, 2, 'Economy', '18C'),
(4, 3, 'Premium', '2A'),
(5, 4, 'Economy', '15D');