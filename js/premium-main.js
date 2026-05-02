/**
 * Premium Interactivity for Reduphine Caps
 * Features: Scroll Reveal, Button Micro-interactions, Video Optimization
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initButtonEffects();
    initVideoOptimizer();
    updateCheckoutLinks();
});

/**
 * Scroll Reveal Animation logic
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.elementor-section, .elementor-column, .elementor-widget');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('reveal', 'active');
            }
        });
    };

    // Add initial classes
    revealElements.forEach(el => el.classList.add('reveal'));
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
}

/**
 * Add extra glow and interaction to buttons
 */
function initButtonEffects() {
    const buttons = document.querySelectorAll('.elementor-button');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            btn.style.setProperty('--x', `${x}px`);
            btn.style.setProperty('--y', `${y}px`);
        });
    });
}

/**
 * Ensure VSL video is handled correctly for performance
 */
function initVideoOptimizer() {
    const videos = document.querySelectorAll('video');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.play().catch(() => {
                    // Autoplay might be blocked, silent fail is fine
                });
            } else {
                entry.target.pause();
            }
        });
    }, { threshold: 0.5 });

    videos.forEach(video => observer.observe(video));
}

/**
 * Utility to easily update checkout links if needed
 */
function updateCheckoutLinks() {
    // This is a placeholder for the user to easily inject their own affiliate IDs
    // Example usage: const affiliateId = 'MY_ID';
    console.log('Premium Main JS Loaded Successfully');
}
