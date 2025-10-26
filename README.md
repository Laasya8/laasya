# Flight Scheduling System

A database management project developed using SQL to organize and automate the scheduling and booking of flights.

## Features

- Manage passenger information
- Manage flight details and seat availability
- Create and manage bookings
- Automatic seat allocation
- Prevent overbooking with database triggers
- Real-time seat availability checks

## Technology Stack

- Backend: Node.js, Express
- Database: MySQL
- Frontend: HTML, CSS, JavaScript, Bootstrap
- Environment Configuration: dotenv

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd flight-scheduling-system
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
- Create a MySQL database named `flight_scheduling_system`
- Run the SQL scripts in the `database` folder:
```bash
mysql -u root -p < database/setup.sql
mysql -u root -p < database/sample_data.sql
```

4. Configure environment variables:
- Copy `.env.example` to `.env` (if it doesn't exist, create it)
- Update the database credentials in `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=flight_scheduling_system
PORT=3001
```

5. Start the server:
```bash
npm start
```
or for development with auto-reload:
```bash
npm run dev
```

6. Open your browser and navigate to:
```
http://localhost:3001
```

## Usage

- Use the navigation menu to access different sections
- Add, view, edit, and delete passengers
- Add, view, and manage flights
- Create new bookings and view existing ones
- The system automatically manages seat availability and prevents overbooking

### API Endpoints

- **Passengers**: `GET/POST/PUT/DELETE /api/passengers`
- **Flights**: `GET/POST/PUT/DELETE /api/flights`
- **Bookings**: `GET/POST/DELETE /api/bookings`
- **Flight Seats**: `GET /api/flights/:id/seats`

### Features

- Real-time seat availability checking
- Automatic seat number assignment
- Prevent overbooking with database triggers
- Input validation and error handling
- Responsive design for mobile and desktop

## Database Schema

The system uses three main tables:

1. **Passengers** - Stores passenger details
2. **Flights** - Maintains flight information and seat availability
3. **Bookings** - Links passengers to flights with seat assignments

## Triggers

The system includes SQL triggers to:
- Automatically reduce available seats when a booking is made
- Restore seats when a booking is cancelled
- Prevent overbooking by checking seat availability before confirming a booking