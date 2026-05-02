/**
 * Premium Interactivity for Reduphine Caps
 * Features: Scroll Reveal, Button Micro-interactions, Video Optimization
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initButtonEffects();
    initVideoOptimizer();
    initVideoOverlayHandlers();
    updateCheckoutLinks();
});

/**
 * Scroll Reveal Animation logic
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.elementor-section:not(.elementor-widget-video), .elementor-column:not(.elementor-widget-video), .elementor-widget:not(.elementor-widget-video)');
    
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

    revealElements.forEach(el => el.classList.add('reveal'));
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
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
 * Handle Video Overlays and Conflicts
 */
function initVideoOverlayHandlers() {
    const videoWidgets = document.querySelectorAll('.elementor-widget-video');
    
    videoWidgets.forEach(widget => {
        const overlay = widget.querySelector('.elementor-custom-embed-image-overlay');
        const video = widget.querySelector('video');
        const playButton = widget.querySelector('.elementor-custom-embed-play');

        const playVideo = () => {
            if (overlay) overlay.style.display = 'none';
            if (playButton) playButton.style.display = 'none';
            if (video) {
                video.play().catch(err => console.log('Autoplay blocked:', err));
                video.controls = true;
            }
        };

        if (overlay) {
            overlay.addEventListener('click', playVideo);
        }
        if (playButton) {
            playButton.addEventListener('click', playVideo);
        }
    });
}

/**
 * Ensure VSL video is handled correctly for performance
 */
function initVideoOptimizer() {
    const videos = document.querySelectorAll('video');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            const isVSL = video.src.includes('VSL-Reduphine');

            if (entry.isIntersecting) {
                // Only autoplay if it's not the VSL (to avoid sound issues) 
                // or if it's already playing.
                // Actually, let's just avoid auto-pausing the VSL once it started.
                if (!isVSL) {
                    video.play().catch(() => {});
                }
            } else {
                // Pause non-VSL videos when out of view
                if (!isVSL) {
                    video.pause();
                }
            }
        });
    }, { threshold: 0.2 });

    videos.forEach(video => observer.observe(video));
}

function updateCheckoutLinks() {
    console.log('Premium Main JS Loaded Successfully');
}
