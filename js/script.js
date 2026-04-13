document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
        menuToggle.setAttribute('aria-expanded', !expanded);
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Reveal Animations on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('hide');
        observer.observe(section);
    });

    // WhatsApp Form Integration
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            const phone = "919936061517"; // Target WhatsApp number

            // Construct the professional WhatsApp message
            const whatsappMessage = `*New Match Inquiry for Vikash Maury*%0A%0A` +
                                    `*From:* ${encodeURIComponent(name)}%0A` +
                                    `*Email:* ${encodeURIComponent(email)}%0A%0A` +
                                    `*Match Details:*%0A${encodeURIComponent(message)}`;

            // Create WhatsApp URL
            const whatsappURL = `https://wa.me/${phone}?text=${whatsappMessage}`;

            // Open WhatsApp in a new tab
            window.open(whatsappURL, '_blank');

            // Reset form
            contactForm.reset();
        });
    }
});

// Add these styles dynamically for animations
const style = document.createElement('style');
style.textContent = `
    .hide {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease-out;
    }
    .reveal {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);