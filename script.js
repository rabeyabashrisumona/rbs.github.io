document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.className = savedTheme;
        updateIcon(savedTheme === 'light-theme');
    }

    themeToggle.addEventListener('click', () => {
        const isLight = body.classList.toggle('light-theme');
        body.classList.toggle('dark-theme', !isLight);
        
        const currentTheme = isLight ? 'light-theme' : 'dark-theme';
        localStorage.setItem('theme', currentTheme);
        updateIcon(isLight);
    });

    function updateIcon(isLight) {
        icon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
    }

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add reveal class to sections and cards for animation
    const animateElements = document.querySelectorAll('.project-card, .skill-category, .timeline-item, .section-title, .card');
    
    // Set initial styles for animation in JS to ensure they show if JS is disabled (progressive enhancement)
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    // Custom Scroll Animation implementation
    window.addEventListener('scroll', () => {
        const revealElements = document.querySelectorAll('.reveal');
        revealElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    });

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
