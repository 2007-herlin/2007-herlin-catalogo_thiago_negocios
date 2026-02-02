/**
 * Advanced Motion UI Library
 * Handles magnetic buttons, text staggering, and scroll reveals.
 */

document.addEventListener('DOMContentLoaded', () => {
    initMagneticButtons();
    initTextReveal();
    initScrollReveal();
});

/* =========================================
   1. MAGNETIC BUTTONS
   ========================================= */
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn-magnetic');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Strength of the pull (lower # = stronger pull)
            const strength = 5;

            // Move the button slightly towards cursor
            btn.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            // Snap back elastic
            btn.style.transform = 'translate(0, 0)';
        });
    });
}

/* =========================================
   2. TEXT REVEAL (Splitting)
   ========================================= */
function initTextReveal() {
    const textElements = document.querySelectorAll('.text-animate');

    textElements.forEach(el => {
        const text = el.innerText;
        el.innerHTML = ''; // Clear original text

        // Split text into spans
        [...text].forEach((char, index) => {
            const span = document.createElement('span');
            span.innerText = char;
            span.className = 'char';

            // Handle space
            if (char === ' ') span.style.width = '0.3em';

            // Stagger delay inline for CSS to use if needed, 
            // but we will trigger class addition with delay loop or CSS nth-child
            span.style.animationDelay = `${index * 30}ms`;

            el.appendChild(span);
        });

        // Observer to trigger animation when visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const chars = entry.target.querySelectorAll('.char');
                    chars.forEach(c => c.classList.add('revealed'));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        observer.observe(el);
    });
}

/* =========================================
   3. SCROLL REVEAL (General)
   ========================================= */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-on-scroll, .stagger-parent');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                // If it's a staggered parent, animate children
                if (entry.target.classList.contains('stagger-parent')) {
                    const children = entry.target.querySelectorAll('.reveal-child');
                    children.forEach((child, idx) => {
                        child.style.transitionDelay = `${idx * 100}ms`;
                    });
                }

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));
}
