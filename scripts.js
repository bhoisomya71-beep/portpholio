document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                entry.target.classList.remove('is-visible'); // Optional: remove when out of view
            }
        });
    }, {
        threshold: 0.3 // Trigger when 30% of the section is visible
    });

    sections.forEach(section => {
        observer.observe(section);
        // Add an initial fade-in style to sections for this to work
        section.style.opacity = 0;
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        section.style.transform = 'translateY(20px)';
    });

    // Add CSS for the 'is-visible' class
    const style = document.createElement('style');
    style.innerHTML = `
        section.is-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});
