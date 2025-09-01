// Loading Screen Control
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Hide loading screen after 4 seconds
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        
        // Remove from DOM after fade animation completes
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 4000);
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Mouse cursor interaction with gradient shapes
    let mouseX = 0;
    let mouseY = 0;
    let isMouseMoving = false;

    const heroRight = document.querySelector('.hero-right');
    const gradientShapes = document.querySelectorAll('.gradient-shape');

    if (heroRight) {
        heroRight.addEventListener('mousemove', (e) => {
            const rect = heroRight.getBoundingClientRect();
            mouseX = (e.clientX - rect.left) / rect.width;
            mouseY = (e.clientY - rect.top) / rect.height;
            isMouseMoving = true;
            
            // Clear timeout if mouse is still moving
            clearTimeout(heroRight.mouseTimeout);
            
            // Set timeout to detect when mouse stops moving
            heroRight.mouseTimeout = setTimeout(() => {
                isMouseMoving = false;
            }, 100);
        });

        heroRight.addEventListener('mouseleave', () => {
            isMouseMoving = false;
            // Reset shapes to original positions
            gradientShapes.forEach(shape => {
                shape.style.transform = '';
            });
        });
    }

    // Animate shapes based on mouse position
    function animateShapes() {
        // Disable or reduce intensity of shape animation on smaller screens
        if (window.innerWidth <= 768) { // Adjust breakpoint as needed
            gradientShapes.forEach(shape => {
                shape.style.transform = ''; // Reset to default
            });
            requestAnimationFrame(animateShapes); // Continue loop but without mouse effect
            return;
        }

        if (isMouseMoving && gradientShapes.length > 0) {
            gradientShapes.forEach((shape, index) => {
                const intensity = 0.3 + (index * 0.1); // Different intensity for each shape
                const offsetX = (mouseX - 0.5) * 100 * intensity;
                const offsetY = (mouseY - 0.5) * 100 * intensity;
                
                // Add rotation based on mouse position
                const rotation = (mouseX - 0.5) * 20;
                
                // Apply transform with smooth transition
                shape.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${rotation}deg)`;
            });
        }
        
        requestAnimationFrame(animateShapes);
    }

    // Start the animation loop
    animateShapes();

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all scroll reveal elements
    document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right').forEach(el => {
        observer.observe(el);
    });

    // Stagger animation for project cards
    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll('.project-item'); // Changed from .project-card to .project-item
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 200);
                });
            }
        });
    }, observerOptions);

    document.querySelectorAll('.projects-showcase').forEach(el => { // Changed from .stagger-animation to .projects-showcase
        staggerObserver.observe(el);
    });

    // Typing animation
    const typingElements = document.querySelectorAll('.typing-on-scroll');

    const typingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('typing-active');
            }
        });
    }, observerOptions);

    typingElements.forEach(el => {
        typingObserver.observe(el);
    });

    // Parallax effect for shapes
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax-element');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });

    // Google Material Design Scroll Animations
    const materialObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add revealed class for scroll animations
                if (entry.target.classList.contains('scroll-reveal') ||
                    entry.target.classList.contains('scroll-reveal-left') ||
                    entry.target.classList.contains('scroll-reveal-right') ||
                    entry.target.classList.contains('scroll-reveal-scale')) {
                    entry.target.classList.add('revealed');
                }

                // Trigger typing animation
                if (entry.target.classList.contains('typing-on-scroll')) {
                    entry.target.classList.add('typing-active');
                }

                // Trigger stagger animations
                if (entry.target.classList.contains('stagger-animation')) {
                    entry.target.classList.add('animate');
                }

                // Add section active class for line animation
                if (entry.target.tagName === 'SECTION') {
                    entry.target.classList.add('section-active');
                }
            }
        });
    }, materialObserverOptions);

    // Observe all scroll reveal elements
    document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .typing-on-scroll, .stagger-animation, section').forEach(el => {
        scrollObserver.observe(el);
    });

    // Parallax effect for elements
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax-element');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });

        // Enhanced parallax for hero shapes (only if screen is large enough)
        if (window.innerWidth > 768) { // Apply only on larger screens
            const shapes = document.querySelectorAll('.gradient-shape'); // Changed from .shape to .gradient-shape
            shapes.forEach((shape, index) => {
                const speed = 0.2 + (index * 0.05);
                const yPos = -(scrolled * speed);
                shape.style.transform += ` translateY(${yPos}px)`;
            });
        }
    });

    // Smooth scroll with easing
    function smoothScrollTo(target) {
        const targetPosition = target.offsetTop - 80;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1000;
        let start = null;

        function animation(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        function easeInOutCubic(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        }

        requestAnimationFrame(animation);
    }

    // Add CSS for floating animation and Material Design effects
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0px) rotate(45deg);
            }
            50% {
                transform: translateY(-10px) rotate(45deg);
            }
        }
        
        /* Removed specific shape animations here as they are handled by unifiedFloat */
        /* .shape-2 { animation: float 4s ease-in-out infinite !important; } */
        /* .shape-3 { animation: float 3.5s ease-in-out infinite !important; } */
        /* .shape-4 { animation: float 4.5s ease-in-out infinite !important; } */
        
        .nav-menu.active {
            position: fixed;
            top: 80px;
            left: 0;
            width: 100%;
            height: calc(100vh - 80px);
            background-color: rgba(0, 0, 0, 0.95);
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 2rem;
            z-index: 999;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }

        /* Material Design Ripple Effect */
        .ripple-effect {
            position: relative;
            overflow: hidden;
        }

        .ripple-effect::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(102, 126, 234, 0.3);
            transform: translate(-50%, -50%);
            transition: width 0.6s ease, height 0.6s ease;
            pointer-events: none;
        }

        .ripple-effect:hover::after {
            width: 300px;
            height: 300px;
        }
    `;
    document.head.appendChild(style);

    // Parallax effect for hero shapes (redundant with previous block, but keeping for clarity)
    // This block will be removed as the previous one handles it more comprehensively and conditionally.
    /*
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.shape');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform += ` translateY(${scrolled * speed}px)`;
        });
    });
    */

    // Add typing effect to hero title (optional enhancement)
    const heroMainTitle = document.querySelector('.hero-main-title'); // Changed from .hero-title
    if (heroMainTitle) {
        const text = heroMainTitle.textContent;
        heroMainTitle.textContent = '';
        heroMainTitle.style.borderRight = '3px solid #667eea';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroMainTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    heroMainTitle.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
});

// Add smooth scroll behavior for the entire document
document.documentElement.style.scrollBehavior = 'smooth';
