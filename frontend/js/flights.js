// API base URL
const API_BASE_URL = 'http://localhost:3001/api';

// Function to format date and time
function formatDateTime(dateTimeString) {
    const date = new Date(dateTimeString);
    return date.toLocaleString();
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

// Load all flights
async function loadFlights() {
    try {
        const response = await fetch(`${API_BASE_URL}/flights`);
        const flights = await response.json();
        
        const tableBody = document.getElementById('flights-table');
        tableBody.innerHTML = flights.map((flight, index) => `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${flight.airline_name}</strong></td>
                <td>${flight.source}</td>
                <td>${flight.destination}</td>
                <td>${formatDateTime(flight.departure_time)}</td>
                <td>${formatDateTime(flight.arrival_time)}</td>
                <td>
                    <span class="badge badge-success">E: ${flight.economy_seats}</span>
                    <span class="badge badge-info">B: ${flight.business_seats}</span>
                    <span class="badge badge-warning">P: ${flight.premium_seats}</span>
                </td>
                <td>
                    <button class="btn btn-sm btn-info view-flight" data-id="${flight.flight_id}">View</button>
                </td>
            </tr>
        `).join('');
        
        // Add event listeners to buttons
        document.querySelectorAll('.view-flight').forEach(button => {
            button.addEventListener('click', viewFlight);
        });
    } catch (error) {
        console.error('Error loading flights:', error);
        showAlert('Failed to load flights', 'danger');
    }
}

// View flight details
async function viewFlight(event) {
    const flightId = event.target.getAttribute('data-id');
    
    try {
        // Get flight details
        const flightResponse = await fetch(`${API_BASE_URL}/flights/${flightId}`);
        const flight = await flightResponse.json();
        
        // Get flight bookings
        const bookingsResponse = await fetch(`${API_BASE_URL}/bookings/flight/${flightId}`);
        const bookings = await bookingsResponse.json();
        
        // Display flight details
        const flightDetailsDiv = document.getElementById('flight-details');
        flightDetailsDiv.innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <h5>Flight Information</h5>
                    <p><strong>Flight ID:</strong> ${flight.flight_id}</p>
                    <p><strong>Airline:</strong> ${flight.airline_name}</p>
                    <p><strong>Route:</strong> ${flight.source} to ${flight.destination}</p>
                    <p><strong>Departure:</strong> ${formatDateTime(flight.departure_time)}</p>
                    <p><strong>Arrival:</strong> ${formatDateTime(flight.arrival_time)}</p>
                </div>
                <div class="col-md-6">
                    <h5>Seat Availability</h5>
                    <p><strong>Economy:</strong> ${flight.economy_seats} seats available ($${flight.economy_price})</p>
                    <p><strong>Business:</strong> ${flight.business_seats} seats available ($${flight.business_price})</p>
                    <p><strong>Premium:</strong> ${flight.premium_seats} seats available ($${flight.premium_price})</p>
                </div>
            </div>
        `;
        
        // Display flight bookings
        const bookingsTableBody = document.getElementById('flight-bookings');
        if (bookings.length === 0) {
            bookingsTableBody.innerHTML = '<tr><td colspan="4" class="text-center">No bookings for this flight</td></tr>';
        } else {
            bookingsTableBody.innerHTML = bookings.map(booking => `
                <tr>
                    <td>${booking.booking_id}</td>
                    <td>${booking.passenger_name}</td>
                    <td>${booking.seat_type}</td>
                    <td>${booking.seat_number}</td>
                </tr>
            `).join('');
        }
        
        // Show the modal using vanilla JavaScript
        const modal = document.getElementById('viewFlightModal');
        modal.style.display = 'block';
        modal.classList.add('show');
        document.body.classList.add('modal-open');
        
        // Add backdrop
        const backdrop = document.createElement('div');
        backdrop.className = 'modal-backdrop fade show';
        backdrop.id = 'modal-backdrop';
        document.body.appendChild(backdrop);
    } catch (error) {
        console.error('Error viewing flight:', error);
        showAlert('Failed to load flight details', 'danger');
    }
}

// Save new flight
async function saveFlight() {
    const flightData = {
        airline_name: document.getElementById('airline_name').value,
        source: document.getElementById('source').value,
        destination: document.getElementById('destination').value,
        departure_time: document.getElementById('departure_time').value,
        arrival_time: document.getElementById('arrival_time').value,
        economy_seats: document.getElementById('economy_seats').value,
        business_seats: document.getElementById('business_seats').value,
        premium_seats: document.getElementById('premium_seats').value,
        economy_price: document.getElementById('economy_price').value,
        business_price: document.getElementById('business_price').value,
        premium_price: document.getElementById('premium_price').value
    };
    
    // Validate form
    if (!flightData.airline_name || !flightData.source || !flightData.destination || 
        !flightData.departure_time || !flightData.arrival_time) {
        showAlert('Please fill all required fields', 'warning');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/flights`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(flightData)
        });
        
        if (response.ok) {
            showAlert('Flight added successfully', 'success');
            closeModal('addFlightModal');
            document.getElementById('add-flight-form').reset();
            loadFlights();
        } else {
            throw new Error('Failed to add flight');
        }
    } catch (error) {
        console.error('Error adding flight:', error);
        showAlert('Failed to add flight', 'danger');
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
    loadFlights();
    setupModalCloseButtons();
    
    // Add event listener to save flight button
    const saveFlightBtn = document.getElementById('save-flight');
    if (saveFlightBtn) {
        saveFlightBtn.addEventListener('click', saveFlight);
    }
});