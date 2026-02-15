const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});
const typingText = document.querySelector('.typing-text');
const roles = ['Full Stack Developer', 'Web Developer', 'Software Engineer'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 150;

function typeRole() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 150;
    }
    if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500;
    }
    setTimeout(typeRole, typingSpeed);
}
setTimeout(typeRole, 1000);
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    cursorOutline.style.left = `${posX}px`;
    cursorOutline.style.top = `${posY}px`;
});
const interactiveElements = document.querySelectorAll('a, button, .btn, input, textarea');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorOutline.style.background = 'rgba(255, 255, 255, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorOutline.style.background = 'transparent';
    });
});
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}
const modal = document.getElementById('resumeModal');
const viewResumeBtn = document.getElementById('viewResume');
const closeBtn = document.querySelector('.close');
if (viewResumeBtn) {
    viewResumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.style.display = 'block';
        // Load PDF in iframe
        const pdfViewer = document.getElementById('pdfViewer');
        if (pdfViewer) {
            pdfViewer.src = 'Praveen R.pdf';
        }
    });
}
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});
console.log('Portfolio loaded successfully!');


// Add magnetic effect to buttons
document.querySelectorAll('.btn, .social-links a').forEach(element => {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        element.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
    });

    element.addEventListener('mouseleave', () => {
        element.style.transform = 'translate(0, 0) scale(1)';
    });
});

// Add tilt effect to cards
document.querySelectorAll('.education-card, .project-card, .skill-category').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// Animated counter for numbers
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Add particle effect on button click
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        for (let i = 0; i < 10; i++) {
            createParticle(x, y, this);
        }
    });
});

function createParticle(x, y, parent) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '5px';
    particle.style.height = '5px';
    particle.style.background = 'rgba(167, 139, 250, 0.8)';
    particle.style.borderRadius = '50%';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '1000';

    parent.appendChild(particle);

    const angle = Math.random() * Math.PI * 2;
    const velocity = 2 + Math.random() * 3;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;

    let posX = x;
    let posY = y;
    let opacity = 1;

    const animate = () => {
        posX += vx;
        posY += vy;
        opacity -= 0.02;

        particle.style.left = posX + 'px';
        particle.style.top = posY + 'px';
        particle.style.opacity = opacity;

        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    };

    requestAnimationFrame(animate);
}

// Add glitch effect to title on hover
const heroTitle = document.querySelector('.hero-text h1');
if (heroTitle) {
    heroTitle.addEventListener('mouseenter', function() {
        this.style.animation = 'glitch 0.3s ease-in-out 3';
    });
}

// Smooth reveal for timeline items
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver2 = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 200);
        }
    });
}, {
    threshold: 0.3
});

timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-50px)';
    item.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    timelineObserver2.observe(item);
});

// Add typing sound effect (visual feedback)
const typingTextElement = document.querySelector('.typing-text');
if (typingTextElement) {
    const observer = new MutationObserver(() => {
        typingTextElement.style.textShadow = '0 0 10px rgba(167, 139, 250, 0.8)';
        setTimeout(() => {
            typingTextElement.style.textShadow = 'none';
        }, 100);
    });

    observer.observe(typingTextElement, {
        characterData: true,
        childList: true,
        subtree: true
    });
}

// Add rainbow trail to cursor
let trail = [];
const trailLength = 10;

document.addEventListener('mousemove', (e) => {
    trail.push({
        x: e.clientX,
        y: e.clientY
    });

    if (trail.length > trailLength) {
        trail.shift();
    }

    trail.forEach((point, index) => {
        const trailDot = document.createElement('div');
        trailDot.style.position = 'fixed';
        trailDot.style.width = '3px';
        trailDot.style.height = '3px';
        trailDot.style.background = `rgba(167, 139, 250, ${(index + 1) / trailLength})`;
        trailDot.style.borderRadius = '50%';
        trailDot.style.left = point.x + 'px';
        trailDot.style.top = point.y + 'px';
        trailDot.style.pointerEvents = 'none';
        trailDot.style.zIndex = '9999';
        trailDot.style.transition = 'opacity 0.3s';

        document.body.appendChild(trailDot);

        setTimeout(() => {
            trailDot.style.opacity = '0';
            setTimeout(() => trailDot.remove(), 300);
        }, 50);
    });
});

console.log('New animations loaded!');


// Remove tilt effect from education cards
document.querySelectorAll('.education-card').forEach(card => {
    // Remove existing event listeners by cloning
    const newCard = card.cloneNode(true);
    card.parentNode.replaceChild(newCard, card);

    // Add simple hover effect
    newCard.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(15px) scale(1.02)';
        this.style.transition = 'all 0.3s ease';
    });

    newCard.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0) scale(1)';
    });
});

// Remove profile image animation
const profileImage = document.querySelector('.hero-image img');
if (profileImage) {
    profileImage.style.animation = 'none';
}

// Simplify project card animations
document.querySelectorAll('.project-card').forEach(card => {
    // Remove tilt effect
    const newCard = card.cloneNode(true);
    card.parentNode.replaceChild(newCard, card);

    // Add simple hover
    newCard.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.transition = 'all 0.3s ease';
    });

    newCard.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

console.log('Education and profile animations updated!');