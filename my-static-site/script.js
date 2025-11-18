// This file contains JavaScript code for the static site.
// It includes functionality for toggling the navigation menu and handling form submissions.

document.getElementById('navToggle').addEventListener('click', function() {
    const nav = document.getElementById('mainNav');
    nav.classList.toggle('active');
});

document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = this.name.value;
    const email = this.email.value;
    const message = this.message.value;

    // Here you can add code to handle the form submission, such as sending the data to a server.
    console.log(`Name: ${name}, Email: ${email}, Message: ${message}`);

    // Reset the form after submission
    this.reset();
});