# ashlaaro Flight Scheduling System - Project Summary

## 📋 Overview

**ashlaaro Flight System** is a full-stack web application for managing flight bookings, passengers, and flight schedules with automated seat management and comprehensive data integrity controls.

---

## 🎯 Project Purpose

A modern database management system that demonstrates:
- Real-world CRUD operations
- Database normalization and referential integrity
- Automated triggers for seat management
- RESTful API architecture
- Modern responsive UI/UX design

---

## 🛠 Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **Body-parser** - Request parsing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **HTML5** - Structure
- **CSS3** - Modern styling with gradients and animations
- **JavaScript (Vanilla)** - Client-side logic
- **Bootstrap 4** - Responsive framework
- **AJAX/Fetch API** - API communication

### Database
- **MySQL** - Relational database
- **SQL Triggers** - Automated seat management
- **Foreign Keys** - Referential integrity

---

## 📊 Database Schema

### Tables

#### 1. **Passengers**
- `passenger_id` (Primary Key)
- `name`, `age`, `gender`, `contact_number`
- `created_at` timestamp

#### 2. **Flights**
- `flight_id` (Primary Key)
- `airline_name`, `source`, `destination`
- `departure_time`, `arrival_time`
- `economy_seats`, `business_seats`, `premium_seats`
- `economy_price`, `business_price`, `premium_price`
- `created_at` timestamp

#### 3. **Bookings**
- `booking_id` (Primary Key)
- `passenger_id` (Foreign Key → Passengers)
- `flight_id` (Foreign Key → Flights)
- `seat_type` (Economy, Business, Premium)
- `seat_number` (Auto-generated)
- `booking_date` timestamp

### Database Features

#### Automated Triggers
1. **`after_booking_insert`** - Automatically reduces available seats when a booking is made
2. **`after_booking_delete`** - Restores seats when a booking is cancelled
3. **`before_booking_insert`** - Prevents overbooking by checking seat availability

#### Key Constraints
- Foreign key constraints with CASCADE on delete
- Unique constraint on (flight_id, seat_number)
- ENUM constraint for seat_type

---

## 🎨 Key Features

### 1. Passenger Management
- ✅ Add new passengers with validation
- ✅ View all passengers in a table
- ✅ Edit passenger information
- ✅ Delete passengers (with cascade to bookings)
- ✅ Input validation (age 0-120, gender validation)

### 2. Flight Management
- ✅ Add new flights with all details
- ✅ View all flights with available seats
- ✅ Check seat availability per flight
- ✅ View flight details with booking information
- ✅ Date validation (arrival after departure)

### 3. Booking Management
- ✅ Create bookings with automatic seat assignment
- ✅ View all bookings with passenger and flight details
- ✅ Cancel bookings (triggers automatically restore seats)
- ✅ Real-time seat availability checking
- ✅ Smart seat number generation with collision prevention
- ✅ Overbooking prevention

### 4. User Interface
- ✅ Modern gradient-based design
- ✅ Smooth animations and transitions
- ✅ Responsive layout (desktop and mobile)
- ✅ Professional color scheme
- ✅ **ashlaaro** branding throughout
- ✅ Sequential row numbering in all tables
- ✅ Interactive modals and forms
- ✅ Real-time alerts and notifications

### 5. API Endpoints

#### Passengers
- `GET /api/passengers` - Get all passengers
- `GET /api/passengers/:id` - Get passenger by ID
- `POST /api/passengers` - Create new passenger
- `PUT /api/passengers/:id` - Update passenger
- `DELETE /api/passengers/:id` - Delete passenger

#### Flights
- `GET /api/flights` - Get all flights
- `GET /api/flights/:id` - Get flight by ID
- `GET /api/flights/:id/seats` - Get available seats
- `POST /api/flights` - Create new flight
- `PUT /api/flights/:id` - Update flight
- `DELETE /api/flights/:id` - Delete flight

#### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get booking by ID
- `GET /api/bookings/passenger/:id` - Get bookings by passenger
- `GET /api/bookings/flight/:id` - Get bookings by flight
- `POST /api/bookings` - Create new booking
- `DELETE /api/bookings/:id` - Cancel booking

---

## 🔧 Recent Improvements

### 1. Code Quality
- ✅ Fixed all JavaScript file references in HTML
- ✅ Improved error handling and validation on all routes
- ✅ Enhanced database configuration with environment variables
- ✅ Better seat generation logic with retry mechanism
- ✅ Removed unused files
- ✅ Added input validation (age, gender, dates, seat types)

### 2. User Experience
- ✅ Sequential row numbering (1, 2, 3...) instead of database IDs
- ✅ Equal-height cards on homepage
- ✅ Fixed gender dropdown display
- ✅ Enhanced visual feedback with alerts
- ✅ Better form validation messages

### 3. Security & Configuration
- ✅ Environment variable support (.env)
- ✅ Sensitive credentials moved out of code
- ✅ Database password protection
- ✅ Added .gitignore for sensitive files

### 4. UI/UX Design
- ✅ Modern gradient color scheme
- ✅ Smooth animations and transitions
- ✅ Professional **ashlaaro** branding
- ✅ Enhanced buttons with hover effects
- ✅ Beautiful tables with gradient headers
- ✅ Modern modals with styled headers
- ✅ Elegant alerts with gradient backgrounds
- ✅ Professional footer design

---

## 📁 Project Structure

```
flight-scheduling-system/
├── backend/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── models/
│   │   ├── Booking.js         # Booking model
│   │   ├── Flight.js          # Flight model
│   │   └── Passenger.js       # Passenger model
│   └── routes/
│       ├── bookings.js        # Booking routes
│       ├── flights.js         # Flight routes
│       └── passengers.js      # Passenger routes
├── database/
│   ├── setup.sql              # Database schema
│   └── sample_data.sql        # Sample data
├── frontend/
│   ├── css/
│   │   └── style.css         # Modern styling
│   ├── js/
│   │   ├── app.js            # Main app logic
│   │   ├── bookings.js       # Booking logic
│   │   ├── flights.js       # Flight logic
│   │   └── passengers.js    # Passenger logic
│   ├── bookings.html         # Bookings page
│   ├── flights.html          # Flights page
│   ├── index.html            # Homepage
│   └── passengers.html      # Passengers page
├── .env.example             # Environment template
├── package.json             # Dependencies
├── server.js               # Server entry point
└── README.md               # Documentation
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14+)
- MySQL (v8+)
- npm

### Installation Steps

1. **Clone Repository**
```bash
git clone <repository-url>
cd flight-scheduling-system
```

2. **Install Dependencies**
```bash
npm install
```

3. **Database Setup**
```bash
mysql -u root -p < database/setup.sql
mysql -u root -p < database/sample_data.sql
```

4. **Environment Configuration**
- Copy `.env.example` to `.env`
- Update database credentials in `.env`

5. **Start Server**
```bash
npm start
# or for development
npm run dev
```

6. **Access Application**
Open browser: `http://localhost:3001`

---

## 💡 Key Highlights

### Database Automation
- **Triggers** automatically manage seat counts
- **No manual seat tracking** required
- **Prevents overbooking** at database level

### Smart Features
- **Auto-generated seat numbers** with uniqueness guarantee
- **Real-time seat availability** checking
- **Cascade deletes** maintain data integrity
- **Input validation** prevents invalid data

### Modern Design
- **Gradient-based UI** with professional look
- **Smooth animations** enhance user experience
- **Fully responsive** design
- **ashlaaro** branding throughout

### Developer Experience
- **Clean code structure** with separation of concerns
- **RESTful API** design
- **Environment-based configuration**
- **Comprehensive error handling**

---

## 📈 Use Cases

### Airlines
- Manage passenger database
- Schedule flights
- Handle bookings
- Track seat availability

### Travel Agencies
- Book flights for customers
- View available flights
- Manage customer bookings
- Check real-time seat availability

### Educational
- Database management demonstration
- CRUD operations showcase
- SQL trigger examples
- RESTful API implementation

---

## 🎓 Learning Outcomes

This project demonstrates:
1. **Full-stack development** (Node.js + Frontend)
2. **Database design** (Normalization, Triggers, Constraints)
3. **RESTful API** design and implementation
4. **Modern UI/UX** design principles
5. **Security best practices** (Environment variables, Input validation)
6. **Software engineering** principles (Code organization, Error handling)

---

## 📝 Future Enhancements (Optional)

- [ ] User authentication and authorization
- [ ] Payment integration
- [ ] Email notifications
- [ ] Advanced search and filtering
- [ ] Reports and analytics dashboard
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Real-time updates with WebSockets

---

## 🏷 Branding

**ashlaaro Flight System** is a modern, professional flight scheduling solution designed for efficiency, reliability, and excellent user experience.

---

## 📞 Project Information

- **Name**: ashlaaro Flight Scheduling System
- **Type**: Full-Stack Web Application
- **Status**: Production Ready
- **Database**: MySQL with Automated Triggers
- **Framework**: Express.js + Bootstrap
- **Design**: Modern Gradient UI with Animations

---

**Built with ❤️ using Node.js, Express, and MySQL**

