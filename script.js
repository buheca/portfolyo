document.addEventListener('DOMContentLoaded', () => {

    //-------------------------------------
    // Navigation Slide (Mobile Menu)
    //-------------------------------------
    const navSlide = () => {
        const burger = document.querySelector('.burger');
        const nav = document.querySelector('.nav-links');
        const navLinks = document.querySelectorAll('.nav-links li');

        burger.addEventListener('click', () => {
            // Toggle Nav visibility
            nav.classList.toggle('nav-active');

            // Burger Animation
            burger.classList.toggle('toggle');
        });

        // Close menu when a link inside is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('nav-active')) {
                    nav.classList.remove('nav-active');
                    burger.classList.remove('toggle');
                }
            });
        });
    };

    //-------------------------------------
    // Scroll Reveal Animation Builder
    //-------------------------------------
    const scrollReveal = () => {
        // Elements to reveal
        const revealElements = document.querySelectorAll('.section-title, .project-card, .collection-item, .contact-container, .intro-content');

        // Setup observer
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Stop observing once revealed
                    obs.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Define base styles and observe
        revealElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            el.style.transition = `all 0.8s cubic-bezier(0.5, 0, 0, 1) ${index % 3 * 0.1}s`;

            observer.observe(el);
        });

        // Add class handler for revealed items
        const style = document.createElement('style');
        style.textContent = `
            .revealed {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;
        document.head.appendChild(style);
    };

    //-------------------------------------
    // Smooth Scrolling for Anchors
    //-------------------------------------
    const initSmoothScrolling = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();

                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    // Adjust for fixed navbar
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            });
        });
    };

    //-------------------------------------
    // Initialize Everything
    //-------------------------------------
    navSlide();
    scrollReveal();
    initSmoothScrolling();

});
