document.addEventListener('DOMContentLoaded', () => {
    console.log("Semiconix'25 page loaded successfully.");

    // --- Modal Functionality ---
    const openModalButtons = document.querySelectorAll('[data-modal-target]');
    const closeModalButtons = document.querySelectorAll('.close-btn');
    const modals = document.querySelectorAll('.modal');

    // Add event listeners to "View Details" buttons
    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = document.querySelector(button.getAttribute('data-modal-target'));
            if (modal) {
                modal.style.display = 'block';
            }
        });
    });

    // Add event listeners to close buttons
    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Close modal when clicking outside of it
    window.addEventListener('click', (event) => {
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // --- Tab Functionality (if used) ---
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // --- Hamburger Menu Functionality ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
    
});
document.addEventListener('DOMContentLoaded', () => {
    // Get all "View Details" buttons
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');

    // Get all modals
    const modals = document.querySelectorAll('.modal');

    // Get all close buttons
    const closeButtons = document.querySelectorAll('.close-btn');

    // Function to open a modal
    const openModal = (targetModalId) => {
        const modal = document.getElementById(targetModalId);
        if (modal) {
            modal.style.display = 'block';
        }
    };

    // Function to close a modal
    const closeModal = (modal) => {
        modal.style.display = 'none';
    };

    // Add event listeners to "View Details" buttons
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            openModal(targetId);
        });
    });

    // Add event listeners to close buttons
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal);
        });
    });

    // Close modal when clicking outside of it
    window.addEventListener('click', (event) => {
        modals.forEach(modal => {
            if (event.target === modal) {
                closeModal(modal);
            }
        });
    });
});