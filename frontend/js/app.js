const API_BASE_URL = 'http://localhost:3001/api';

function formatDateTime(dateTimeString) {
    const date = new Date(dateTimeString);
    return date.toLocaleString();
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString();
}

function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="close" data-dismiss="alert" aria-label="Close">
            <span aria-hidden="true">&times;</span>
        </button>
    `;
    
    const container = document.querySelector('.container');
    if (container) {
        container.insertBefore(alertDiv, container.firstChild);
    } else {
        document.body.insertBefore(alertDiv, document.body.firstChild);
    }
    
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

async function loadRecentFlights() {
    try {
        const response = await fetch(`${API_BASE_URL}/flights`);
        const flights = await response.json();
        
        const recentFlightsDiv = document.getElementById('recent-flights');
        if (!recentFlightsDiv) return;
        
        const recentFlights = flights.slice(0, 5);
        
        recentFlightsDiv.innerHTML = recentFlights.map(flight => `
            <a href="#" class="list-group-item list-group-item-action flight-card">
                <div class="d-flex w-100 justify-content-between">
                    <h5 class="mb-1">${flight.airline_name}</h5>
                    <small>${flight.flight_id}</small>
                </div>
                <p class="mb-1">${flight.source} to ${flight.destination}</p>
                <small>Departure: ${formatDateTime(flight.departure_time)}</small>
            </a>
        `).join('');
    } catch (error) {
        console.error('Error loading recent flights:', error);
    }
}

async function loadRecentBookings() {
    try {
        const response = await fetch(`${API_BASE_URL}/bookings`);
        const bookings = await response.json();
        
        const recentBookingsDiv = document.getElementById('recent-bookings');
        if (!recentBookingsDiv) return;
        
        const recentBookings = bookings.slice(0, 5);
        
        recentBookingsDiv.innerHTML = recentBookings.map(booking => `
            <a href="#" class="list-group-item list-group-item-action booking-card">
                <div class="d-flex w-100 justify-content-between">
                    <h5 class="mb-1">${booking.passenger_name}</h5>
                    <small>${booking.booking_id}</small>
                </div>
                <p class="mb-1">${booking.airline_name} - ${booking.source} to ${booking.destination}</p>
                <small>Seat: ${booking.seat_type} (${booking.seat_number})</small>
            </a>
        `).join('');
    } catch (error) {
        console.error('Error loading recent bookings:', error);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        loadRecentFlights();
        loadRecentBookings();
    }
});