// Parthcrete Green Concrete Solutions - Interactive Features (Fixed)
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initThemeToggle();
    initMobileNavigation();
    initSmoothScrolling();
    initGalleryFilters();
    initContactForm();
    initScrollAnimations();
    initHeaderScroll();
    initActiveNavLinks();
    initScrollToTop();
    initFormEffects();
    initButtonEffects();
    initLoadingAnimation();
    initCalculatorHighlights();
    initTableInteractions();
    initLeadershipEffects();
    initBrochureButtons();
    
    // Initialize icons after DOM is ready
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
});

// Theme Toggle Functionality - FIXED
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;
    
    const themeIcon = themeToggle.querySelector('.theme-icon');
    const body = document.body;
    
    // Check for saved theme preference or default to light theme
    let currentTheme = 'light';
    try {
        currentTheme = localStorage.getItem('parthcrete-theme') || 'light';
    } catch (e) {
        currentTheme = 'light';
    }
    
    // Apply saved theme
    setTheme(currentTheme);
    
    themeToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        currentTheme = newTheme;
        
        // Save theme preference
        try {
            localStorage.setItem('parthcrete-theme', newTheme);
        } catch (e) {
            // Handle localStorage not available
            console.log('localStorage not available');
        }
        
        // Add animation effect
        themeToggle.style.transform = 'scale(0.9) rotate(180deg)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    });
    
    function setTheme(theme) {
        // Remove any existing theme classes
        body.removeAttribute('data-theme');
        body.classList.remove('theme-light', 'theme-dark');
        
        // Apply new theme
        body.setAttribute('data-theme', theme);
        body.classList.add(`theme-${theme}`);
        
        // Update icon
        if (themeIcon) {
            if (theme === 'dark') {
                themeIcon.setAttribute('data-feather', 'moon');
            } else {
                themeIcon.setAttribute('data-feather', 'sun');
            }
            
            // Replace feather icons
            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        }
        
        // Update current theme variable
        currentTheme = theme;
        
        // Add smooth transition class
        if (!body.classList.contains('theme-transition')) {
            body.classList.add('theme-transition');
            setTimeout(() => {
                body.classList.remove('theme-transition');
            }, 300);
        }
        
        // Force repaint
        body.style.display = 'none';
        body.offsetHeight;
        body.style.display = '';
    }
}

// Mobile Navigation - FIXED
function initMobileNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');
    const body = document.body;

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            navMenu.classList.toggle('active');
            body.classList.toggle('nav-open');
            
            // Toggle hamburger icon with animation
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.setAttribute('data-feather', 'x');
                navToggle.style.transform = 'rotate(90deg)';
            } else {
                icon.setAttribute('data-feather', 'menu');
                navToggle.style.transform = 'rotate(0deg)';
            }
            
            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        });

        // Close menu when clicking on nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                body.classList.remove('nav-open');
                const icon = navToggle.querySelector('i');
                icon.setAttribute('data-feather', 'menu');
                navToggle.style.transform = 'rotate(0deg)';
                if (typeof feather !== 'undefined') {
                    feather.replace();
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                body.classList.remove('nav-open');
                const icon = navToggle.querySelector('i');
                icon.setAttribute('data-feather', 'menu');
                navToggle.style.transform = 'rotate(0deg)';
                if (typeof feather !== 'undefined') {
                    feather.replace();
                }
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                body.classList.remove('nav-open');
                const icon = navToggle.querySelector('i');
                icon.setAttribute('data-feather', 'menu');
                navToggle.style.transform = 'rotate(0deg)';
                if (typeof feather !== 'undefined') {
                    feather.replace();
                }
            }
        });
    }
}

// Enhanced Smooth Scrolling for Navigation Links - FIXED
function initSmoothScrolling() {
    // Get all navigation links and CTA buttons
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;
            
            e.preventDefault();
            e.stopPropagation();
            
            // Find the target section
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 80;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Add active state animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
                
                // Close mobile menu if open
                const navMenu = document.getElementById('nav-menu');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    document.body.classList.remove('nav-open');
                }
            }
        });
    });
}

// Gallery Filtering with Enhanced Animation - FIXED
function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.gallery__filter');
    const galleryItems = document.querySelectorAll('.gallery__item');
    
    if (filterButtons.length === 0 || galleryItems.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const filter = button.getAttribute('data-filter');
            
            // Update active button with animation
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.style.transform = 'scale(1)';
            });
            button.classList.add('active');
            button.style.transform = 'scale(1.05)';
            
            // Filter gallery items with staggered animation
            galleryItems.forEach((item, index) => {
                const category = item.getAttribute('data-category');
                
                // First, hide all items
                item.style.opacity = '0';
                item.style.transform = 'translateY(30px) scale(0.9)';
                
                setTimeout(() => {
                    if (filter === 'all' || category === filter) {
                        item.classList.remove('hidden');
                        item.style.display = 'block';
                        
                        // Show with staggered animation
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0) scale(1)';
                        }, index * 100);
                    } else {
                        setTimeout(() => {
                            item.classList.add('hidden');
                            item.style.display = 'none';
                        }, 300);
                    }
                }, 100);
            });
        });
    });
}

// Enhanced Contact Form with Validation - FIXED
function initContactForm() {
    const form = document.getElementById('contact-form');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Add loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<i data-feather="loader" class="spin"></i> Sending...';
        submitBtn.disabled = true;
        
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
        
        // Clear previous messages
        clearFormMessages();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Simulate API call delay (in real implementation, this would be an actual API call)
        setTimeout(() => {
            // Validate form
            const validation = validateForm(data);
            if (validation.isValid) {
                showFormSuccess();
                form.reset();
                // Reset form field styles
                const formControls = form.querySelectorAll('.form-control');
                formControls.forEach(control => {
                    control.style.borderColor = '';
                    control.style.boxShadow = '';
                });
            } else {
                showFormError(validation.errors);
                highlightErrorFields(validation.fieldErrors);
            }
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

function validateForm(data) {
    const errors = [];
    const fieldErrors = {};
    
    // Validate name
    if (!data.name || data.name.trim().length < 2) {
        errors.push('• Please enter a valid name (at least 2 characters)');
        fieldErrors.name = true;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        errors.push('• Please enter a valid email address');
        fieldErrors.email = true;
    }
    
    // Validate phone
    const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
    if (!data.phone || !phoneRegex.test(data.phone.trim())) {
        errors.push('• Please enter a valid phone number (at least 10 digits)');
        fieldErrors.phone = true;
    }
    
    // Validate project type
    if (!data['project-type']) {
        errors.push('• Please select a project type');
        fieldErrors['project-type'] = true;
    }
    
    // Validate message
    if (!data.message || data.message.trim().length < 10) {
        errors.push('• Please enter a message with at least 10 characters');
        fieldErrors.message = true;
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors,
        fieldErrors: fieldErrors
    };
}

function highlightErrorFields(fieldErrors) {
    const form = document.getElementById('contact-form');
    const formControls = form.querySelectorAll('.form-control');
    
    formControls.forEach(control => {
        const fieldName = control.getAttribute('name');
        if (fieldErrors[fieldName]) {
            control.style.borderColor = 'var(--color-error)';
            control.style.boxShadow = '0 0 0 3px rgba(192, 21, 47, 0.1)';
            
            // Remove error styling when user starts typing
            control.addEventListener('input', function() {
                this.style.borderColor = '';
                this.style.boxShadow = '';
            }, { once: true });
        }
    });
}

function clearFormMessages() {
    const existingMessages = document.querySelectorAll('.form-message');
    existingMessages.forEach(msg => {
        msg.style.opacity = '0';
        msg.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            if (msg.parentNode) {
                msg.remove();
            }
        }, 300);
    });
}

function showFormSuccess() {
    const form = document.getElementById('contact-form');
    const successMessage = document.createElement('div');
    successMessage.className = 'form-message form-success';
    successMessage.style.cssText = 'opacity: 0; transform: translateY(20px); transition: all 0.3s ease;';
    successMessage.innerHTML = `
        <div style="background: rgba(90, 184, 52, 0.1); padding: 24px; border-radius: 12px; color: var(--color-primary); text-align: center; margin-bottom: 24px; border: 2px solid var(--color-primary); display: flex; align-items: center; justify-content: center; gap: 12px; box-shadow: 0 8px 25px rgba(90, 184, 52, 0.15);">
            <i data-feather="check-circle" style="width: 24px; height: 24px;"></i>
            <div>
                <p style="margin: 0; font-weight: 600; font-size: 16px;">Thank you for your inquiry!</p>
                <p style="margin: 4px 0 0 0; font-size: 14px; opacity: 0.8;">We'll contact you within 24 hours to discuss your AAC block requirements.</p>
            </div>
        </div>
    `;
    
    form.parentNode.insertBefore(successMessage, form);
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
    
    // Animate in
    setTimeout(() => {
        successMessage.style.opacity = '1';
        successMessage.style.transform = 'translateY(0)';
    }, 100);
    
    // Remove success message after 10 seconds
    setTimeout(() => {
        if (successMessage.parentNode) {
            successMessage.style.opacity = '0';
            successMessage.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                if (successMessage.parentNode) {
                    successMessage.remove();
                }
            }, 300);
        }
    }, 10000);
}

function showFormError(errors) {
    const form = document.getElementById('contact-form');
    const errorMessage = document.createElement('div');
    errorMessage.className = 'form-message form-error';
    errorMessage.style.cssText = 'opacity: 0; transform: translateY(20px); transition: all 0.3s ease;';
    errorMessage.innerHTML = `
        <div style="background: rgba(192, 21, 47, 0.08); padding: 24px; border-radius: 12px; color: var(--color-error); margin-bottom: 24px; border: 2px solid rgba(192, 21, 47, 0.3); box-shadow: 0 8px 25px rgba(192, 21, 47, 0.1);">
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                <i data-feather="alert-circle" style="width: 24px; height: 24px;"></i>
                <strong>Please correct the following errors:</strong>
            </div>
            <div style="font-weight: 500; line-height: 1.6;">${errors.join('<br>')}</div>
        </div>
    `;
    
    form.parentNode.insertBefore(errorMessage, form);
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
    
    // Animate in
    setTimeout(() => {
        errorMessage.style.opacity = '1';
        errorMessage.style.transform = 'translateY(0)';
    }, 100);
    
    // Scroll to error message
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Remove error message after 15 seconds
    setTimeout(() => {
        if (errorMessage.parentNode) {
            errorMessage.style.opacity = '0';
            errorMessage.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                if (errorMessage.parentNode) {
                    errorMessage.remove();
                }
            }, 300);
        }
    }, 15000);
}

// Enhanced Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add staggered animation for grids
                if (element.closest('.products__grid') || 
                    element.closest('.advantages__grid') || 
                    element.closest('.quality__grid') ||
                    element.closest('.applications__grid') ||
                    element.closest('.leadership__grid')) {
                    
                    const parent = element.closest('.products__grid, .advantages__grid, .quality__grid, .applications__grid, .leadership__grid');
                    const index = Array.from(parent.children).indexOf(element);
                    setTimeout(() => {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    }, index * 150);
                } else {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(`
        .product__card, .advantage__card, .quality__card, .application__category, 
        .stat, .vision-mission__card, .factory__card, .contact__item, .gallery__item,
        .size__card, .calculator__section, .standards__info, .company__card, .leader__card
    `);
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease';
        observer.observe(el);
    });
}

// Enhanced Header Scroll Effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    let lastScrollTop = 0;
    
    const throttledScroll = throttle(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class for styling changes
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide/show header based on scroll direction
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling down - hide header
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up - show header
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, 10);
    
    window.addEventListener('scroll', throttledScroll);
}

// Active Navigation Link Highlighting - ENHANCED
function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');
    
    const throttledNavHighlight = throttle(() => {
        let current = '';
        const scrollPosition = window.scrollY + 150;
        
        // Check each section to see which one is currently in view
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = sectionId;
            }
        });
        
        // Update active navigation links
        navLinks.forEach(link => {
            link.classList.remove('active');
            const linkHref = link.getAttribute('href');
            if (linkHref === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, 100);
    
    window.addEventListener('scroll', throttledNavHighlight);
}

// Enhanced Scroll to Top Button
function initScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '<i data-feather="chevron-up"></i>';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 56px;
        height: 56px;
        background: linear-gradient(135deg, var(--color-primary), var(--parrot-green-light, #96CC39));
        border: none;
        border-radius: 50%;
        color: white;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 8px 25px rgba(90, 184, 52, 0.3);
        opacity: 0;
        transform: translateY(20px);
    `;
    
    scrollBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Add click animation
        scrollBtn.style.transform = 'translateY(20px) scale(0.9)';
        setTimeout(() => {
            scrollBtn.style.transform = 'translateY(0) scale(1)';
        }, 150);
    });
    
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'translateY(-4px) scale(1.05)';
        scrollBtn.style.boxShadow = '0 12px 35px rgba(90, 184, 52, 0.4)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = 'translateY(0) scale(1)';
        scrollBtn.style.boxShadow = '0 8px 25px rgba(90, 184, 52, 0.3)';
    });
    
    const throttledScrollBtn = throttle(() => {
        if (window.scrollY > 400) {
            scrollBtn.style.display = 'flex';
            setTimeout(() => {
                scrollBtn.style.opacity = '1';
                scrollBtn.style.transform = 'translateY(0)';
            }, 100);
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.transform = 'translateY(20px)';
            setTimeout(() => {
                if (scrollBtn.style.opacity === '0') {
                    scrollBtn.style.display = 'none';
                }
            }, 300);
        }
    }, 100);
    
    window.addEventListener('scroll', throttledScrollBtn);
    
    document.body.appendChild(scrollBtn);
    
    // Replace icons after adding to DOM
    setTimeout(() => {
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
    }, 100);
}

// Enhanced Form Field Effects
function initFormEffects() {
    const formControls = document.querySelectorAll('.form-control');
    
    formControls.forEach(control => {
        // Focus effects
        control.addEventListener('focus', function() {
            this.style.borderColor = 'var(--color-primary)';
            this.style.boxShadow = '0 0 0 3px rgba(90, 184, 52, 0.1)';
            this.style.transform = 'translateY(-2px)';
        });
        
        // Blur effects
        control.addEventListener('blur', function() {
            if (!this.value) {
                this.style.borderColor = '';
                this.style.boxShadow = '';
                this.style.transform = '';
            }
        });
        
        // Input validation feedback
        control.addEventListener('input', function() {
            if (this.value) {
                this.style.borderColor = 'var(--color-primary)';
                this.style.boxShadow = '0 0 0 2px rgba(90, 184, 52, 0.1)';
            }
        });
    });
}

// Enhanced Button Effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn, .gallery__filter, .theme-toggle');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.disabled) {
                this.style.transform = 'translateY(-3px)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = '';
            }
        });
        
        button.addEventListener('mousedown', function() {
            if (!this.disabled) {
                this.style.transform = 'translateY(-1px) scale(0.98)';
            }
        });
        
        button.addEventListener('mouseup', function() {
            if (!this.disabled && !this.classList.contains('active')) {
                this.style.transform = 'translateY(-3px)';
            }
        });
    });
}

// Loading Animation
function initLoadingAnimation() {
    const body = document.body;
    
    // Add loading class initially
    body.classList.add('loading');
    
    // Remove loading class when everything is loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            body.classList.remove('loading');
            body.classList.add('loaded');
            
            // Trigger hero animation
            const heroContent = document.querySelector('.hero__content');
            if (heroContent) {
                heroContent.style.animation = 'fadeInUp 1s ease forwards';
            }
        }, 500);
    });
}

// Calculator Highlights
function initCalculatorHighlights() {
    const sizeCards = document.querySelectorAll('.size__card');
    
    sizeCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderColor = 'var(--color-primary)';
            this.style.boxShadow = '0 8px 25px rgba(90, 184, 52, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.borderColor = '';
            this.style.boxShadow = '';
        });
    });
}

// Table Interactions
function initTableInteractions() {
    const tableRows = document.querySelectorAll('.specs__grid tbody tr');
    
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'rgba(90, 184, 52, 0.05)';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
    });
}

// Leadership Section Effects
function initLeadershipEffects() {
    const leaderCards = document.querySelectorAll('.leader__card');
    
    leaderCards.forEach(card => {
        // Enhanced hover effects for leadership cards
        card.addEventListener('mouseenter', function() {
            const photo = this.querySelector('.leader__photo');
            const icon = this.querySelector('.leader__icon');
            const chip = this.querySelector('.experience__chip');
            
            if (photo) {
                photo.style.transform = 'scale(1.1) rotate(5deg)';
                photo.style.borderColor = 'var(--parrot-green-light)';
            }
            
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(-5deg)';
                icon.style.stroke = 'var(--parrot-green-light)';
            }
            
            if (chip) {
                chip.style.background = 'var(--color-primary)';
                chip.style.color = 'white';
                chip.style.transform = 'translateY(-4px) scale(1.05)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const photo = this.querySelector('.leader__photo');
            const icon = this.querySelector('.leader__icon');
            const chip = this.querySelector('.experience__chip');
            
            if (photo) {
                photo.style.transform = '';
                photo.style.borderColor = '';
            }
            
            if (icon) {
                icon.style.transform = '';
                icon.style.stroke = '';
            }
            
            if (chip) {
                chip.style.background = '';
                chip.style.color = '';
                chip.style.transform = '';
            }
        });
        
        // Click animation for leadership cards
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
}

// Brochure Buttons Enhanced Functionality
function initBrochureButtons() {
    const brochureButtons = document.querySelectorAll('.btn--brochure, .btn--brochure-footer');
    
    brochureButtons.forEach(button => {
        // Add download analytics and enhanced effects
        button.addEventListener('click', function(e) {
            // Add download animation
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'translateY(-8px) rotate(360deg)';
                setTimeout(() => {
                    icon.style.transform = '';
                }, 500);
            }
            
            // Add button animation
            this.style.transform = 'translateY(-2px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Show download feedback
            showDownloadFeedback();
        });
        
        // Enhanced hover effects
        button.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'translateY(-2px)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
}

function showDownloadFeedback() {
    // Create temporary feedback message
    const feedback = document.createElement('div');
    feedback.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: var(--color-primary);
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 8px 25px rgba(90, 184, 52, 0.3);
        z-index: 10000;
        font-weight: 500;
        font-size: 14px;
        opacity: 0;
        transform: translateX(100px);
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 8px;
    `;
    feedback.innerHTML = '<i data-feather="download" style="width: 16px; height: 16px;"></i>Brochure download started!';
    
    document.body.appendChild(feedback);
    
    // Replace icons
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
    
    // Animate in
    setTimeout(() => {
        feedback.style.opacity = '1';
        feedback.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        feedback.style.opacity = '0';
        feedback.style.transform = 'translateX(100px)';
        setTimeout(() => {
            if (feedback.parentNode) {
                feedback.remove();
            }
        }, 300);
    }, 3000);
}

// Handle window resize events
window.addEventListener('resize', throttle(function() {
    // Close mobile menu on resize
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const body = document.body;
    
    if (window.innerWidth > 768 && navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        body.classList.remove('nav-open');
        if (navToggle) {
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.setAttribute('data-feather', 'menu');
                navToggle.style.transform = 'rotate(0deg)';
                if (typeof feather !== 'undefined') {
                    feather.replace();
                }
            }
        }
    }
}, 250));

// Keyboard Navigation Enhancement
document.addEventListener('keydown', function(e) {
    // Tab navigation enhancement
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
    
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('nav-menu');
        const body = document.body;
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            body.classList.remove('nav-open');
        }
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Performance optimization: Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Page Visibility API for better performance
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden, pause animations
        document.body.classList.add('page-hidden');
    } else {
        // Page is visible, resume animations
        document.body.classList.remove('page-hidden');
    }
});

// Error handling for any missing elements
window.addEventListener('error', function(e) {
    console.warn('Parthcrete: Non-critical error handled:', e.message);
});

// Add CSS for enhanced functionality
const enhancedStyle = document.createElement('style');
enhancedStyle.textContent = `
    .keyboard-navigation *:focus {
        outline: 2px solid var(--color-primary) !important;
        outline-offset: 2px !important;
    }
    
    .theme-transition,
    .theme-transition * {
        transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease !important;
    }
    
    .loading {
        opacity: 0;
        pointer-events: none;
    }
    
    .loaded {
        opacity: 1;
        pointer-events: auto;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(40px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    .spin {
        animation: spin 1s linear infinite;
    }
    
    .page-hidden * {
        animation-play-state: paused !important;
    }
    
    .header.scrolled {
        background: var(--theme-glass);
        backdrop-filter: blur(20px);
        box-shadow: 0 2px 20px var(--theme-shadow);
    }
    
    @media (max-width: 768px) {
        .nav__menu.active {
            display: flex !important;
        }
    }
`;
document.head.appendChild(enhancedStyle);

// Ensure feather icons are replaced when page loads
window.addEventListener('load', function() {
    setTimeout(() => {
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
    }, 100);
});

// Force theme initialization after a short delay to ensure DOM is ready
setTimeout(() => {
    const body = document.body;
    if (!body.hasAttribute('data-theme')) {
        body.setAttribute('data-theme', 'light');
        body.classList.add('theme-light');
    }
}, 500);