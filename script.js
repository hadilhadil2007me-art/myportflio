// Sticky Navbar
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Typing Effect
const typeElements = ["Web Applications.", "Interactive UIs.", "Creative Solutions."];
let count = 0;
let letterCount = 0;
let currentText = '';
let isDeleting = false;

function type() {
    if (count === typeElements.length) {
        count = 0; 
    }
    
    currentText = typeElements[count];
    
    if (isDeleting) {
        // Remove a letter
        document.getElementById('typewriter').textContent = currentText.slice(0, letterCount--);
    } else {
        // Add a letter
        document.getElementById('typewriter').textContent = currentText.slice(0, letterCount++);
    }
    
    let typeSpeed = 100;
    
    if (isDeleting) {
        typeSpeed /= 2; // Delete faster
    }
    
    if (!isDeleting && letterCount === currentText.length + 1) {
        typeSpeed = 2000; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && letterCount === 0) {
        isDeleting = false;
        count++;
        typeSpeed = 500; // Pause before typing next word
    }
    
    setTimeout(type, typeSpeed);
}

// Start typing effect on load
document.addEventListener('DOMContentLoaded', type);

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.project-card, .about-container, .contact-container, .section-title');

// Initial setup to add 'reveal' class to elements we want to animate
revealElements.forEach(el => el.classList.add('reveal'));

function checkReveal() {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;

    revealElements.forEach(el => {
        const revealTop = el.getBoundingClientRect().top;
        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', checkReveal);
// Run once on load
checkReveal();
