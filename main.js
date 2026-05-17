/**
 * CodeSmasher.ai - Main JavaScript File
 * Handles smooth scrolling, navbar effects, animations, and interactions
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScroll();
    initNavbarScroll();
    initNavbar();
    initHeroTechAnimation();
    initAnimations();
    initDropdownIcons();
    initTeamCarousel();
});

/**
 * Initialize smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (!href || href === '#' || this.classList.contains('dropdown-toggle')) {
                return;
            }

            const target = document.querySelector(href);
            if (!target) {
                return;
            }

            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            closeMobileNavbar();
        });
    });
}

/**
 * Close mobile navbar collapse and open dropdowns
 */
function closeMobileNavbar() {
    const navbarCollapse = document.getElementById('navbarNav');
    if (!navbarCollapse || !navbarCollapse.classList.contains('show')) {
        return;
    }

    const collapseInstance = bootstrap.Collapse.getInstance(navbarCollapse);
    if (collapseInstance) {
        collapseInstance.hide();
    }
}

/**
 * Navbar: mobile menu close, dropdown coordination
 */
function initNavbar() {
    const navbarCollapse = document.getElementById('navbarNav');
    if (!navbarCollapse) {
        return;
    }

    navbarCollapse.querySelectorAll('.nav-link:not(.dropdown-toggle), .dropdown-item').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992) {
                closeMobileNavbar();
            }
        });
    });

    document.querySelectorAll('.navbar .dropdown').forEach(dropdown => {
        dropdown.addEventListener('show.bs.dropdown', () => {
            if (window.innerWidth < 992) {
                document.querySelectorAll('.navbar .dropdown.show').forEach(openDropdown => {
                    if (openDropdown !== dropdown) {
                        const toggle = openDropdown.querySelector('.dropdown-toggle');
                        const instance = toggle ? bootstrap.Dropdown.getInstance(toggle) : null;
                        if (instance) {
                            instance.hide();
                        }
                    }
                });
            }
        });
    });
}

/**
 * Initialize navbar scroll effect
 */
function initNavbarScroll() {
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
}

/**
 * Animate number counter
 * @param {HTMLElement} element - The element containing the counter
 */
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            // Handle different formats: percentage, plus sign, or plain number
            if (target === 98) {
                element.textContent = target + '%';
            } else if (target > 10) {
                element.textContent = target + '+';
            } else {
                element.textContent = target;
            }
            clearInterval(timer);
        } else {
            if (target === 98) {
                element.textContent = Math.floor(current) + '%';
            } else if (target > 10) {
                element.textContent = Math.floor(current) + '+';
            } else {
                element.textContent = Math.floor(current);
            }
        }
    }, 16);
}

/**
 * Initialize scroll animations using Intersection Observer
 */
function initAnimations() {
    // Intersection Observer options
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    // Create Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animate counters when they come into view
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    if (!counter.classList.contains('animated')) {
                        counter.classList.add('animated');
                        animateCounter(counter);
                    }
                });
            }
        });
    }, observerOptions);

    // Observe all sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Observe service cards and other animated elements
    document.querySelectorAll('.service-card, .drive-card, .why-card').forEach(card => {
        observer.observe(card);
    });
}

/**
 * Utility function to check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @returns {boolean} - True if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Add fade-in animation to elements when they enter viewport
 */
function addFadeInOnScroll() {
    const elements = document.querySelectorAll('.fade-in-up');
    
    elements.forEach(element => {
        if (isInViewport(element)) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Call fade-in on scroll
window.addEventListener('scroll', addFadeInOnScroll);
window.addEventListener('load', addFadeInOnScroll);

/**
 * Animated node network on hero background (remote teams / software feel)
 */
function initHeroTechAnimation() {
    const canvas = document.getElementById('heroTechCanvas');
    if (!canvas) {
        return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const ctx = canvas.getContext('2d');
    const nodes = [];
    const nodeCount = window.innerWidth < 768 ? 28 : 48;
    const maxDistance = 140;
    let animationId;

    function resize() {
        const parent = canvas.parentElement;
        canvas.width = parent.offsetWidth;
        canvas.height = parent.offsetHeight;
    }

    function createNodes() {
        nodes.length = 0;
        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                radius: Math.random() * 2 + 1.5
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            a.x += a.vx;
            a.y += a.vy;

            if (a.x <= 0 || a.x >= canvas.width) a.vx *= -1;
            if (a.y <= 0 || a.y >= canvas.height) a.vy *= -1;

            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDistance) {
                    const opacity = (1 - dist / maxDistance) * 0.35;
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(46, 204, 113, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }

            ctx.beginPath();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
            ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
            ctx.fill();
        }

        animationId = requestAnimationFrame(draw);
    }

    resize();
    createNodes();
    draw();

    window.addEventListener('resize', () => {
        resize();
        createNodes();
    });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            draw();
        }
    });
}

/**
 * Initialize dropdown icon toggle functionality
 * Arrow points UP when dropdown is open, DOWN when closed
 */
function initDropdownIcons() {
    // Get all dropdown toggles
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    dropdownToggles.forEach(toggle => {
        // Set initial state - arrows should point DOWN when closed
        const icon = toggle.querySelector('.dropdown-icon');
        if (icon) {
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            icon.style.transform = isExpanded ? 'rotate(0deg)' : 'rotate(180deg)';
        }
        
        // Listen for Bootstrap dropdown show/hide events
        toggle.addEventListener('show.bs.dropdown', function() {
            const icon = this.querySelector('.dropdown-icon');
            if (icon) {
                icon.style.transform = 'rotate(0deg)'; // Point UP when open
            }
        });
        
        toggle.addEventListener('hide.bs.dropdown', function() {
            const icon = this.querySelector('.dropdown-icon');
            if (icon) {
                icon.style.transform = 'rotate(180deg)'; // Point DOWN when closed
            }
        });
        
        // Also handle click events for better compatibility
        toggle.addEventListener('click', function() {
            const icon = this.querySelector('.dropdown-icon');
            if (icon) {
                // Small delay to sync with Bootstrap's state change
                setTimeout(() => {
                    const isExpanded = this.getAttribute('aria-expanded') === 'true';
                    icon.style.transform = isExpanded ? 'rotate(0deg)' : 'rotate(180deg)';
                }, 10);
            }
        });
    });
}

/**
 * Initialize team carousel with responsive behavior
 * Desktop: Shows 3 cards per slide (slides 0, 3, 6)
 * Mobile: Shows 1 card per slide (all 9 slides)
 */
function initTeamCarousel() {
    const carousel = document.getElementById('teamCarousel');
    if (!carousel) return;

    const allSlides = carousel.querySelectorAll('.carousel-item');
    const desktopSlides = [0, 3, 6]; // Slides that show 3 cards on desktop
    
    // Function to get next valid slide index
    function getNextValidSlide(currentIndex, direction, isDesktop) {
        if (isDesktop) {
            const currentDesktopIndex = desktopSlides.indexOf(currentIndex);
            if (currentDesktopIndex === -1) {
                // Current slide is not a desktop slide, find nearest
                return desktopSlides.reduce((prev, curr) => 
                    Math.abs(curr - currentIndex) < Math.abs(prev - currentIndex) ? curr : prev
                );
            }
            
            if (direction === 'next') {
                return desktopSlides[(currentDesktopIndex + 1) % desktopSlides.length];
            } else {
                return desktopSlides[currentDesktopIndex === 0 ? desktopSlides.length - 1 : currentDesktopIndex - 1];
            }
        } else {
            // Mobile: allow all slides
            if (direction === 'next') {
                return (currentIndex + 1) % allSlides.length;
            } else {
                return currentIndex === 0 ? allSlides.length - 1 : currentIndex - 1;
            }
        }
    }

    // Initialize carousel with conditional interval
    let carouselInstance;
    let autoAdvanceTimer;
    
    function initCarousel() {
        const isDesktop = window.innerWidth >= 992;
        
        // Destroy existing instance if any
        if (carouselInstance) {
            carouselInstance.dispose();
        }
        
        // Clear any existing auto-advance timer
        if (autoAdvanceTimer) {
            clearInterval(autoAdvanceTimer);
        }
        
        carouselInstance = new bootstrap.Carousel(carousel, {
            interval: false, // We'll handle auto-advance manually
            wrap: true,
            keyboard: true
        });
        
        // Set up manual auto-advance
        function autoAdvance() {
            const activeSlide = carousel.querySelector('.carousel-item.active');
            const currentIndex = Array.from(allSlides).indexOf(activeSlide);
            const direction = 'next';
            const nextSlide = getNextValidSlide(currentIndex, direction, isDesktop);
            
            if (nextSlide !== currentIndex) {
                carouselInstance.to(nextSlide);
            }
        }
        
        // Start auto-advance timer
        const interval = isDesktop ? 4000 : 3000;
        autoAdvanceTimer = setInterval(autoAdvance, interval);
    }
    
    initCarousel();

    // Reset auto-advance timer on manual navigation
    function resetAutoAdvance() {
        if (autoAdvanceTimer) {
            clearInterval(autoAdvanceTimer);
        }
        const isDesktop = window.innerWidth >= 992;
        const interval = isDesktop ? 4000 : 3000;
        
        function autoAdvance() {
            const activeSlide = carousel.querySelector('.carousel-item.active');
            const currentIndex = Array.from(allSlides).indexOf(activeSlide);
            const direction = 'next';
            const nextSlide = getNextValidSlide(currentIndex, direction, isDesktop);
            
            if (nextSlide !== currentIndex) {
                carouselInstance.to(nextSlide);
            }
        }
        
        autoAdvanceTimer = setInterval(autoAdvance, interval);
    }

    // Handle slide event BEFORE it happens
    carousel.addEventListener('slide.bs.carousel', function(e) {
        const isDesktop = window.innerWidth >= 992;
        const targetIndex = e.to;
        const currentIndex = e.from;
        
        if (isDesktop) {
            // On desktop, only allow navigation to desktop slides (0, 3, 6)
            if (!desktopSlides.includes(targetIndex)) {
                e.preventDefault();
                
                // Determine direction
                const direction = targetIndex > currentIndex ? 'next' : 'prev';
                const nextValidSlide = getNextValidSlide(currentIndex, direction, true);
                
                // Use setTimeout to ensure preventDefault has taken effect
                setTimeout(() => {
                    carouselInstance.to(nextValidSlide);
                }, 10);
                return;
            }
        }
        
        // Reset auto-advance timer on valid slide change
        resetAutoAdvance();
    });
    
    // Handle slide completion
    carousel.addEventListener('slid.bs.carousel', function() {
        resetAutoAdvance();
    });

    // Handle control button clicks
    const prevButton = carousel.querySelector('.carousel-control-prev');
    const nextButton = carousel.querySelector('.carousel-control-next');
    
    if (prevButton) {
        prevButton.addEventListener('click', function(e) {
            const isDesktop = window.innerWidth >= 992;
            if (isDesktop) {
                const activeSlide = carousel.querySelector('.carousel-item.active');
                const currentIndex = Array.from(allSlides).indexOf(activeSlide);
                const nextSlide = getNextValidSlide(currentIndex, 'prev', true);
                
                if (nextSlide !== currentIndex) {
                    e.preventDefault();
                    e.stopPropagation();
                    carouselInstance.to(nextSlide);
                    resetAutoAdvance();
                }
            }
        });
    }
    
    if (nextButton) {
        nextButton.addEventListener('click', function(e) {
            const isDesktop = window.innerWidth >= 992;
            if (isDesktop) {
                const activeSlide = carousel.querySelector('.carousel-item.active');
                const currentIndex = Array.from(allSlides).indexOf(activeSlide);
                const nextSlide = getNextValidSlide(currentIndex, 'next', true);
                
                if (nextSlide !== currentIndex) {
                    e.preventDefault();
                    e.stopPropagation();
                    carouselInstance.to(nextSlide);
                    resetAutoAdvance();
                }
            }
        });
    }

    // Handle indicator clicks
    const indicators = carousel.querySelectorAll('.carousel-indicators button');
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function(e) {
            const isDesktop = window.innerWidth >= 992;
            if (isDesktop && !desktopSlides.includes(index)) {
                e.preventDefault();
                e.stopPropagation();
                
                const activeSlide = carousel.querySelector('.carousel-item.active');
                const currentIndex = Array.from(allSlides).indexOf(activeSlide);
                const direction = index > currentIndex ? 'next' : 'prev';
                const nextSlide = getNextValidSlide(currentIndex, direction, true);
                carouselInstance.to(nextSlide);
                resetAutoAdvance();
            } else {
                resetAutoAdvance();
            }
        });
    });

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            const isDesktop = window.innerWidth >= 992;
            const activeSlide = carousel.querySelector('.carousel-item.active');
            const currentIndex = Array.from(allSlides).indexOf(activeSlide);
            
            // Reinitialize carousel with correct settings
            initCarousel();
            
            if (isDesktop) {
                // On desktop, ensure we're on a desktop slide (0, 3, or 6)
                if (!desktopSlides.includes(currentIndex)) {
                    const nearestSlide = desktopSlides.reduce((prev, curr) => 
                        Math.abs(curr - currentIndex) < Math.abs(prev - currentIndex) ? curr : prev
                    );
                    carouselInstance.to(nearestSlide);
                }
            }
        }, 250);
    });
}
