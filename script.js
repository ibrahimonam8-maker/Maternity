// C.A.R.E Pro - Maternal Emergency Tracking System
// JavaScript functionality for modals, navigation, and form handling

// Global variables
let currentPatientData = {};
let currentPage = 'bioDataPage';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('C.A.R.E Pro initialized');
    initializeApp();
});

// Initialize application
function initializeApp() {
    // Set current date for date inputs
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if (!input.id.includes('lmp') && !input.id.includes('edd') && !input.id.includes('gbd')) {
            input.value = today;
        }
    });
    
    // Add event listeners for form validation
    setupFormValidation();
    
    // Initialize navigation
    setupNavigation();
}

// Setup form validation
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            validateForm(form);
        });
    });
}

// Setup navigation
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
        });
    });
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Reset patient modal to first page
        if (modalId === 'patientModal') {
            showPage('bioDataPage');
            currentPatientData = {};
        }
        
        // Add animation
        modal.querySelector('.modal-content').style.animation = 'modalSlideIn 0.3s ease';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Clear forms when closing modals
        clearForm(modalId);
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});

// Patient modal page navigation
function showPage(pageId) {
    const pages = document.querySelectorAll('.modal-page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
    }
}

function nextPage(pageId) {
    if (validateCurrentPage()) {
        saveCurrentPageData();
        showPage(pageId);
    }
}

function prevPage(pageId) {
    showPage(pageId);
}

// Form validation
function validateCurrentPage() {
    const currentPageElement = document.getElementById(currentPage);
    const requiredFields = currentPageElement.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            field.style.borderColor = '#e9ecef';
        }
    });
    
    if (!isValid) {
        showMessage('Please fill in all required fields before proceeding.', 'error');
    }
    
    return isValid;
}

function validateForm(form) {
    const requiredFields = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            field.style.borderColor = '#e9ecef';
        }
    });
    
    return isValid;
}

// Save current page data
function saveCurrentPageData() {
    const currentPageElement = document.getElementById(currentPage);
    const inputs = currentPageElement.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        currentPatientData[input.id] = input.value;
    });
}

// Clear form
function clearForm(modalId) {
    const modal = document.getElementById(modalId);
    const forms = modal.querySelectorAll('form');
    forms.forEach(form => {
        form.reset();
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.style.borderColor = '#e9ecef';
        });
    });
    
    if (modalId === 'patientModal') {
        currentPatientData = {};
        showPage('bioDataPage');
    }
}

// Submit patient data
function submitPatient() {
    if (validateCurrentPage()) {
        saveCurrentPageData();
        
        // Simulate API call
        showLoading();
        
        setTimeout(() => {
            hideLoading();
            showMessage('Patient registered successfully!', 'success');
            
            // Reset form and close modal
            setTimeout(() => {
                closeModal('patientModal');
                updateDashboardStats();
            }, 2000);
        }, 1500);
    }
}

// Risk profiling functions
function saveRiskProfile() {
    const form = document.querySelector('.risk-form');
    if (validateForm(form)) {
        showLoading();
        
        setTimeout(() => {
            hideLoading();
            showMessage('Risk profile saved successfully!', 'success');
            
            setTimeout(() => {
                closeModal('riskModal');
                updateDashboardStats();
            }, 2000);
        }, 1500);
    }
}

// Referral functions
function saveReferral() {
    const form = document.querySelector('.referral-form');
    if (validateForm(form)) {
        showLoading();
        
        setTimeout(() => {
            hideLoading();
            showMessage('Referral saved successfully!', 'success');
            
            setTimeout(() => {
                closeModal('referralModal');
            }, 2000);
        }, 1500);
    }
}

// Appointment functions
function saveAppointment() {
    const form = document.querySelector('.appointment-form');
    if (validateForm(form)) {
        showLoading();
        
        setTimeout(() => {
            hideLoading();
            showMessage('Appointment scheduled successfully!', 'success');
            
            setTimeout(() => {
                closeModal('appointmentModal');
                updateDashboardStats();
            }, 2000);
        }, 1500);
    }
}

// Dashboard functions
function showSection(section) {
    console.log('Showing section:', section);
    // This function can be expanded to show different dashboard sections
}

function updateDashboardStats() {
    // Simulate updating dashboard statistics
    const highRiskElement = document.querySelector('.stat-card:nth-child(1) .stat-number');
    const appointmentsElement = document.querySelector('.stat-card:nth-child(2) .stat-number');
    
    if (highRiskElement) {
        const currentValue = parseInt(highRiskElement.textContent);
        highRiskElement.textContent = currentValue + 1;
    }
    
    if (appointmentsElement) {
        const currentValue = parseInt(appointmentsElement.textContent);
        appointmentsElement.textContent = currentValue + 1;
    }
}

// Utility functions
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const icon = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-triangle';
    messageDiv.innerHTML = `<i class="${icon}"></i>${message}`;
    
    // Insert message at the top of the modal content
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        modalContent.insertBefore(messageDiv, modalContent.firstChild);
        
        // Auto remove message after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

function showLoading() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-success');
    buttons.forEach(btn => {
        if (btn.textContent.includes('Save') || btn.textContent.includes('Submit')) {
            btn.innerHTML = '<span class="loading"></span> Processing...';
            btn.disabled = true;
        }
    });
}

function hideLoading() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-success');
    buttons.forEach(btn => {
        if (btn.innerHTML.includes('loading')) {
            if (btn.textContent.includes('Submit')) {
                btn.innerHTML = 'Submit';
            } else if (btn.textContent.includes('Save')) {
                btn.innerHTML = 'Save';
            }
            btn.disabled = false;
        }
    });
}

// Protocol card click handlers
document.addEventListener('DOMContentLoaded', function() {
    const protocolCards = document.querySelectorAll('.protocol-card');
    protocolCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            
            if (title === 'Add New Protocol') {
                showMessage('Protocol creation feature coming soon!', 'success');
            } else {
                showMessage(`Opening ${title} protocol...`, 'success');
            }
        });
    });
});

// Appointment item actions
document.addEventListener('DOMContentLoaded', function() {
    const appointmentItems = document.querySelectorAll('.appointment-item');
    appointmentItems.forEach(item => {
        const editBtn = item.querySelector('.btn-outline');
        const cancelBtn = item.querySelector('.btn-danger');
        
        if (editBtn) {
            editBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                showMessage('Edit appointment feature coming soon!', 'success');
            });
        }
        
        if (cancelBtn) {
            cancelBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                if (confirm('Are you sure you want to cancel this appointment?')) {
                    item.style.opacity = '0.5';
                    item.style.textDecoration = 'line-through';
                    showMessage('Appointment cancelled successfully!', 'success');
                }
            });
        }
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC key to close modals
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal[style*="block"]');
        if (openModal) {
            closeModal(openModal.id);
        }
    }
    
    // Ctrl/Cmd + Enter to submit forms
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const activeModal = document.querySelector('.modal[style*="block"]');
        if (activeModal) {
            const submitBtn = activeModal.querySelector('.btn-success, .btn-primary');
            if (submitBtn && !submitBtn.disabled) {
                submitBtn.click();
            }
        }
    }
});

// Form field enhancements
document.addEventListener('DOMContentLoaded', function() {
    // Auto-format phone numbers
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length >= 10) {
                value = value.substring(0, 10);
            }
            this.value = value;
        });
    });
    
    // Auto-calculate EDD from LMP
    const lmpInput = document.getElementById('lmp');
    const eddInput = document.getElementById('edd');
    
    if (lmpInput && eddInput) {
        lmpInput.addEventListener('change', function() {
            if (this.value) {
                const lmpDate = new Date(this.value);
                const eddDate = new Date(lmpDate);
                eddDate.setDate(eddDate.getDate() + 280); // 40 weeks
                eddInput.value = eddDate.toISOString().split('T')[0];
            }
        });
    }
    
    // Real-time form validation
    const allInputs = document.querySelectorAll('input, select, textarea');
    allInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = '#dc3545';
            } else {
                this.style.borderColor = '#e9ecef';
            }
        });
        
        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(220, 53, 69)' && this.value.trim()) {
                this.style.borderColor = '#e9ecef';
            }
        });
    });
});

// Export functions for global access
window.openModal = openModal;
window.closeModal = closeModal;
window.nextPage = nextPage;
window.prevPage = prevPage;
window.submitPatient = submitPatient;
window.saveRiskProfile = saveRiskProfile;
window.saveReferral = saveReferral;
window.saveAppointment = saveAppointment;
window.showSection = showSection;
