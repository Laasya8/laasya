// API base URL
const API_BASE_URL = 'http://localhost:3001/api';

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

// Load all passengers
async function loadPassengers() {
    try {
        const response = await fetch(`${API_BASE_URL}/passengers`);
        const passengers = await response.json();
        
        const tableBody = document.getElementById('passengers-table');
        tableBody.innerHTML = passengers.map((passenger, index) => `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${passenger.name}</strong></td>
                <td>${passenger.age}</td>
                <td>${passenger.gender}</td>
                <td>${passenger.contact_number}</td>
                <td>
                    <button class="btn btn-sm btn-info view-passenger" data-id="${passenger.passenger_id}">View</button>
                    <button class="btn btn-sm btn-warning edit-passenger" data-id="${passenger.passenger_id}">Edit</button>
                    <button class="btn btn-sm btn-danger delete-passenger" data-id="${passenger.passenger_id}">Delete</button>
                </td>
            </tr>
        `).join('');
        
        // Add event listeners to buttons
        document.querySelectorAll('.view-passenger').forEach(button => {
            button.addEventListener('click', viewPassenger);
        });
        
        document.querySelectorAll('.edit-passenger').forEach(button => {
            button.addEventListener('click', editPassenger);
        });
        
        document.querySelectorAll('.delete-passenger').forEach(button => {
            button.addEventListener('click', deletePassenger);
        });
    } catch (error) {
        console.error('Error loading passengers:', error);
        showAlert('Failed to load passengers', 'danger');
    }
}

// View passenger details
async function viewPassenger(event) {
    const passengerId = event.target.getAttribute('data-id');
    
    try {
        const response = await fetch(`${API_BASE_URL}/passengers/${passengerId}`);
        const passenger = await response.json();
        
        // For simplicity, we'll just show an alert with passenger details
        alert(`Passenger Details:\n\nID: ${passenger.passenger_id}\nName: ${passenger.name}\nAge: ${passenger.age}\nGender: ${passenger.gender}\nContact: ${passenger.contact_number}`);
    } catch (error) {
        console.error('Error viewing passenger:', error);
        showAlert('Failed to load passenger details', 'danger');
    }
}

// Edit passenger
async function editPassenger(event) {
    const passengerId = event.target.getAttribute('data-id');
    
    try {
        const response = await fetch(`${API_BASE_URL}/passengers/${passengerId}`);
        const passenger = await response.json();
        
        // Populate the edit form
        document.getElementById('edit-passenger-id').value = passenger.passenger_id;
        document.getElementById('edit-name').value = passenger.name;
        document.getElementById('edit-age').value = passenger.age;
        document.getElementById('edit-gender').value = passenger.gender;
        document.getElementById('edit-contact_number').value = passenger.contact_number;
        
        // Show the edit modal using vanilla JavaScript
        const modal = document.getElementById('editPassengerModal');
        modal.style.display = 'block';
        modal.classList.add('show');
        document.body.classList.add('modal-open');
        
        // Add backdrop
        const backdrop = document.createElement('div');
        backdrop.className = 'modal-backdrop fade show';
        backdrop.id = 'modal-backdrop';
        document.body.appendChild(backdrop);
    } catch (error) {
        console.error('Error editing passenger:', error);
        showAlert('Failed to load passenger for editing', 'danger');
    }
}

// Update passenger
async function updatePassenger() {
    const passengerId = document.getElementById('edit-passenger-id').value;
    const passengerData = {
        name: document.getElementById('edit-name').value,
        age: document.getElementById('edit-age').value,
        gender: document.getElementById('edit-gender').value,
        contact_number: document.getElementById('edit-contact_number').value
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/passengers/${passengerId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(passengerData)
        });
        
        if (response.ok) {
            showAlert('Passenger updated successfully', 'success');
            closeModal('editPassengerModal');
            loadPassengers();
        } else {
            throw new Error('Failed to update passenger');
        }
    } catch (error) {
        console.error('Error updating passenger:', error);
        showAlert('Failed to update passenger', 'danger');
    }
}

// Delete passenger
async function deletePassenger(event) {
    const passengerId = event.target.getAttribute('data-id');
    
    if (confirm('Are you sure you want to delete this passenger? This will also delete all their bookings.')) {
        try {
            const response = await fetch(`${API_BASE_URL}/passengers/${passengerId}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                showAlert('Passenger deleted successfully', 'success');
                loadPassengers();
            } else {
                throw new Error('Failed to delete passenger');
            }
        } catch (error) {
            console.error('Error deleting passenger:', error);
            showAlert('Failed to delete passenger', 'danger');
        }
    }
}

// Save new passenger
async function savePassenger() {
    const passengerData = {
        name: document.getElementById('name').value,
        age: document.getElementById('age').value,
        gender: document.getElementById('gender').value,
        contact_number: document.getElementById('contact_number').value
    };
    
    // Validate form
    if (!passengerData.name || !passengerData.age || !passengerData.gender || !passengerData.contact_number) {
        showAlert('Please fill all fields', 'warning');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/passengers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(passengerData)
        });
        
        if (response.ok) {
            showAlert('Passenger added successfully', 'success');
            closeModal('addPassengerModal');
            document.getElementById('add-passenger-form').reset();
            loadPassengers();
        } else {
            throw new Error('Failed to add passenger');
        }
    } catch (error) {
        console.error('Error adding passenger:', error);
        showAlert('Failed to add passenger', 'danger');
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
    loadPassengers();
    setupModalCloseButtons();
    
    // Add event listener to save passenger button
    const savePassengerBtn = document.getElementById('save-passenger');
    if (savePassengerBtn) {
        savePassengerBtn.addEventListener('click', savePassenger);
    }
    
    // Add event listener to update passenger button
    const updatePassengerBtn = document.getElementById('update-passenger');
    if (updatePassengerBtn) {
        updatePassengerBtn.addEventListener('click', updatePassenger);
    }
});