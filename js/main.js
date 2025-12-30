// Typing Animation
const typingText = document.querySelector(".typing-text span");
const roles = ["B.Tech IT Student", "Full Stack Developer", "IoT Enthusiast", "Software Engineer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeEffect = () => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 100 : 200;
    
    if (!isDeleting && charIndex < currentRole.length) {
        // Typing
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    } else if (isDeleting && charIndex > 0) {
        // Deleting
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Switch mode
        isDeleting = !isDeleting;
        
        if (!isDeleting) {
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    // Pause at end of typing or deletion
    let delta = typingSpeed;
    if (!isDeleting && charIndex === currentRole.length) {
        delta = 2000;
    } else if (isDeleting && charIndex === 0) {
        delta = 500;
    }

    setTimeout(typeEffect, delta);
}

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

// Form Handling (Visual Only)
const contactForm = document.querySelector('.contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'Sending...';
        btn.style.opacity = '0.7';
        
        setTimeout(() => {
            btn.innerText = 'Message Sent!';
            btn.style.backgroundColor = 'var(--accent-primary)';
            btn.style.color = '#000';
            contactForm.reset();
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = 'transparent';
                btn.style.color = 'var(--accent-primary)';
                btn.style.opacity = '1';
            }, 3000);
        }, 1500);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
