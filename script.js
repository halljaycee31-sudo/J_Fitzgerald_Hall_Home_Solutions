// Theme Toggle

const toggleButton = document.getElementById('theme-toggle');

toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
        toggleButton.textContent = "☀️";
    } else {
        toggleButton.textContent = "🌙";
    }
});

// Contact Form

const form = document.getElementById('contactForm');
const message = document.getElementById('form-message');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    message.textContent =
        "Thank you! Your message has been received.";

    form.reset();
});

// Navbar Background Change

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0,0,0,0.95)';
    } else {
        navbar.style.background = 'rgba(0,0,0,0.80)';
    }
});
