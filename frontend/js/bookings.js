// API base URL
const API_BASE_URL = 'http://localhost:3001/api';

// Function to format date and time
function formatDateTime(dateTimeString) {
    const date = new Date(dateTimeString);
    return date.toLocaleString();
}

// Function to format date only
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString();
}

// Function to show alert message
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
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// Load all bookings
async function loadBookings() {
    try {
        const response = await fetch(`${API_BASE_URL}/bookings`);
        const bookings = await response.json();
        
        const tableBody = document.getElementById('bookings-table');
        tableBody.innerHTML = bookings.map((booking, index) => `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${booking.passenger_name}</strong></td>
                <td>${booking.airline_name}</td>
                <td>${booking.source} - ${booking.destination}</td>
                <td>${formatDateTime(booking.departure_time)}</td>
                <td><span class="badge badge-info">${booking.seat_type}</span></td>
                <td>${booking.seat_number}</td>
                <td>${formatDate(booking.booking_date)}</td>
                <td>
                    <button class="btn btn-sm btn-info view-booking" data-id="${booking.booking_id}">View</button>
                    <button class="btn btn-sm btn-danger delete-booking" data-id="${booking.booking_id}">Cancel</button>
                </td>
            </tr>
        `).join('');
        
        // Add event listeners to buttons
        document.querySelectorAll('.view-booking').forEach(button => {
            button.addEventListener('click', viewBooking);
        });
        
        document.querySelectorAll('.delete-booking').forEach(button => {
            button.addEventListener('click', deleteBooking);
        });
    } catch (error) {
        console.error('Error loading bookings:', error);
        showAlert('Failed to load bookings', 'danger');
    }
}

// Load passengers for dropdown
async function loadPassengersForDropdown() {
    try {
        const response = await fetch(`${API_BASE_URL}/passengers`);
        const passengers = await response.json();
        
        const passengerSelect = document.getElementById('passenger_id');
        passengerSelect.innerHTML = '<option value="">Select Passenger</option>' +
            passengers.map(passenger => `
                <option value="${passenger.passenger_id}">${passenger.name} (${passenger.contact_number})</option>
            `).join('');
    } catch (error) {
        console.error('Error loading passengers:', error);
    }
}

// Load flights for dropdown
async function loadFlightsForDropdown() {
    try {
        const response = await fetch(`${API_BASE_URL}/flights`);
        const flights = await response.json();
        
        const flightSelect = document.getElementById('flight_id');
        flightSelect.innerHTML = '<option value="">Select Flight</option>' +
            flights.map(flight => `
                <option value="${flight.flight_id}">${flight.airline_name}: ${flight.source} to ${flight.destination} (${formatDateTime(flight.departure_time)})</option>
            `).join('');
    } catch (error) {
        console.error('Error loading flights:', error);
    }
}

// Check seat availability
async function checkSeatAvailability() {
    const flightId = document.getElementById('flight_id').value;
    const seatType = document.getElementById('seat_type').value;
    
    if (!flightId || !seatType) {
        document.getElementById('seat-availability').classList.add('d-none');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/flights/${flightId}/seats`);
        const seats = await response.json();
        
        let availableSeats = 0;
        if (seatType === 'Economy') {
            availableSeats = seats.economy_seats;
        } else if (seatType === 'Business') {
            availableSeats = seats.business_seats;
        } else if (seatType === 'Premium') {
            availableSeats = seats.premium_seats;
        }
        
        const availabilityDiv = document.getElementById('seat-availability');
        availabilityDiv.classList.remove('d-none');
        
        if (availableSeats > 0) {
            availabilityDiv.className = 'alert alert-success';
            availabilityDiv.innerHTML = `<strong>${availableSeats}</strong> ${seatType} seats available for this flight.`;
        } else {
            availabilityDiv.className = 'alert alert-danger';
            availabilityDiv.innerHTML = `No ${seatType} seats available for this flight.`;
        }
    } catch (error) {
        console.error('Error checking seat availability:', error);
    }
}

// View booking details
async function viewBooking(event) {
    const bookingId = event.target.getAttribute('data-id');
    
    try {
        const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`);
        const booking = await response.json();
        
        // Display booking details
        const bookingDetailsDiv = document.getElementById('booking-details');
        bookingDetailsDiv.innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <h5>Booking Information</h5>
                    <p><strong>Booking ID:</strong> ${booking.booking_id}</p>
                    <p><strong>Passenger:</strong> ${booking.passenger_name}</p>
                    <p><strong>Flight:</strong> ${booking.airline_name} (${booking.flight_id})</p>
                    <p><strong>Route:</strong> ${booking.source} to ${booking.destination}</p>
                </div>
                <div class="col-md-6">
                    <h5>Flight Details</h5>
                    <p><strong>Departure:</strong> ${formatDateTime(booking.departure_time)}</p>
                    <p><strong>Arrival:</strong> ${formatDateTime(booking.arrival_time)}</p>
                    <p><strong>Seat Type:</strong> ${booking.seat_type}</p>
                    <p><strong>Seat Number:</strong> ${booking.seat_number}</p>
                    <p><strong>Booking Date:</strong> ${formatDateTime(booking.booking_date)}</p>
                </div>
            </div>
        `;
        
        // Show the modal using vanilla JavaScript
        const modal = document.getElementById('viewBookingModal');
        modal.style.display = 'block';
        modal.classList.add('show');
        document.body.classList.add('modal-open');
        
        // Add backdrop
        const backdrop = document.createElement('div');
        backdrop.className = 'modal-backdrop fade show';
        backdrop.id = 'modal-backdrop';
        document.body.appendChild(backdrop);
    } catch (error) {
        console.error('Error viewing booking:', error);
        showAlert('Failed to load booking details', 'danger');
    }
}

// Delete booking
async function deleteBooking(event) {
    const bookingId = event.target.getAttribute('data-id');
    
    if (confirm('Are you sure you want to cancel this booking?')) {
        try {
            const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                showAlert('Booking cancelled successfully', 'success');
                loadBookings();
            } else {
                throw new Error('Failed to cancel booking');
            }
        } catch (error) {
            console.error('Error cancelling booking:', error);
            showAlert('Failed to cancel booking', 'danger');
        }
    }
}

// Save new booking
async function saveBooking() {
    const bookingData = {
        passenger_id: document.getElementById('passenger_id').value,
        flight_id: document.getElementById('flight_id').value,
        seat_type: document.getElementById('seat_type').value
    };
    
    // Validate form
    if (!bookingData.passenger_id || !bookingData.flight_id || !bookingData.seat_type) {
        showAlert('Please fill all fields', 'warning');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        });
        
        if (response.ok) {
            showAlert('Booking created successfully', 'success');
            closeModal('addBookingModal');
            document.getElementById('add-booking-form').reset();
            document.getElementById('seat-availability').classList.add('d-none');
            loadBookings();
        } else {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to create booking');
        }
    } catch (error) {
        console.error('Error creating booking:', error);
        showAlert(error.message || 'Failed to create booking', 'danger');
    }
}

// Function to close modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
    modal.classList.remove('show');
    document.body.classList.remove('modal-open');
    
    // Remove backdrop
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) {
        backdrop.remove();
    }
}

// Function to handle modal close buttons
function setupModalCloseButtons() {
    // Close buttons for modals
    document.querySelectorAll('[data-dismiss="modal"]').forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Close modal when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadBookings();
    loadPassengersForDropdown();
    loadFlightsForDropdown();
    setupModalCloseButtons();
    
    // Add event listener to save booking button
    const saveBookingBtn = document.getElementById('save-booking');
    if (saveBookingBtn) {
        saveBookingBtn.addEventListener('click', saveBooking);
    }
    
    // Add event listeners to check seat availability
    const flightSelect = document.getElementById('flight_id');
    const seatTypeSelect = document.getElementById('seat_type');
    
    if (flightSelect) {
        flightSelect.addEventListener('change', checkSeatAvailability);
    }
    
    if (seatTypeSelect) {
        seatTypeSelect.addEventListener('change', checkSeatAvailability);
    }
});