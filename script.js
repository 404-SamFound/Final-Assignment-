document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('header .nav-links a');
    const sections = document.querySelectorAll('main section');

    // Function to handle navigation
    function showSection(sectionId) {
        sections.forEach(section => {
            if ('#' + section.id === sectionId) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });
    }

    // Add click event listeners to all navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); // Prevent default anchor jump
            const targetId = this.getAttribute('href');
            showSection(targetId);
        });
    });
    
    // Also handle the hero button click
    const heroButton = document.querySelector('.hero a.btn');
    if(heroButton) {
        heroButton.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            showSection(targetId);
        });
    }


    // Handle the contact form submission
    const inquiryForm = document.getElementById('inquiry-form');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Stop form from reloading the page
            
            // You can add code here to send data to a server later.
            // For now, we'll just show a confirmation message.
            
            alert('Thank you for your inquiry! We will get back to you soon.');
            
            // Clear the form fields after submission
            inquiryForm.reset();
        });
    }

    // Show the home section by default on page load
    showSection('#home');
});