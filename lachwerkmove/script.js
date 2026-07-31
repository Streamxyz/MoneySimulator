/* ========================================
   Lachwerkmove - JavaScript Functionality
   Moving with a smile since 2018
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // =====================
    // Cookie Consent Manager
    // =====================
    const cookieBanner = document.getElementById('cookie-consent');
    const cookieAccept = document.getElementById('cookie-accept');
    const cookieDecline = document.getElementById('cookie-decline');
    const cookieSettings = document.getElementById('cookie-settings');
    
    // Check if user has already made a choice
    const cookieConsent = localStorage.getItem('cookieConsent');
    
    if (!cookieConsent) {
        // Show banner after 2 seconds
        setTimeout(() => {
            cookieBanner.classList.add('active');
        }, 2000);
    }
    
    if (cookieAccept) {
        cookieAccept.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'accepted');
            cookieBanner.classList.remove('active');
            enableAnalytics();
            enableMarketing();
        });
    }
    
    if (cookieDecline) {
        cookieDecline.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'declined');
            cookieBanner.classList.remove('active');
            // Only functional cookies remain enabled
        });
    }
    
    if (cookieSettings) {
        cookieSettings.addEventListener('click', function() {
            // Open detailed cookie settings modal
            openCookieSettings();
        });
    }
    
    function enableAnalytics() {
        console.log('Analytics cookies enabled');
        // Initialize Google Analytics or other analytics tools
        // gtag('config', 'GA_MEASUREMENT_ID');
    }
    
    function enableMarketing() {
        console.log('Marketing cookies enabled');
        // Enable marketing/tracking pixels
        // Facebook Pixel, Google Ads, etc.
    }
    
    function openCookieSettings() {
        // Create and show cookie settings modal
        const modal = document.createElement('div');
        modal.className = 'cookie-settings-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>Cookie Settings</h3>
                <p>Choose which types of cookies you want to allow:</p>
                <div class="cookie-options">
                    <label class="cookie-option">
                        <input type="checkbox" checked disabled>
                        <span>
                            <strong>Functional Cookies</strong>
                            <small>Required for website functionality</small>
                        </span>
                    </label>
                    <label class="cookie-option">
                        <input type="checkbox" id="analytics-cookies">
                        <span>
                            <strong>Analytics Cookies</strong>
                            <small>Help us improve the website</small>
                        </span>
                    </label>
                    <label class="cookie-option">
                        <input type="checkbox" id="marketing-cookies">
                        <span>
                            <strong>Marketing Cookies</strong>
                            <small>Show relevant advertisements</small>
                        </span>
                    </label>
                </div>
                <div class="modal-buttons">
                    <button class="btn btn-secondary" onclick="this.closest('.cookie-settings-modal').remove()">Cancel</button>
                    <button class="btn btn-primary" id="save-cookie-preferences">Save Preferences</button>
                </div>
            </div>
        `;
        
        // Add styles for modal
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10001;
        `;
        
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            background: white;
            padding: 40px;
            border-radius: 10px;
            max-width: 500px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
        `;
        
        document.body.appendChild(modal);
        
        // Handle save preferences
        const saveBtn = document.getElementById('save-cookie-preferences');
        if (saveBtn) {
            saveBtn.addEventListener('click', function() {
                const analytics = document.getElementById('analytics-cookies').checked;
                const marketing = document.getElementById('marketing-cookies').checked;
                
                localStorage.setItem('cookieConsent', 'custom');
                localStorage.setItem('analyticsEnabled', analytics);
                localStorage.setItem('marketingEnabled', marketing);
                
                if (analytics) enableAnalytics();
                if (marketing) enableMarketing();
                
                cookieBanner.classList.remove('active');
                modal.remove();
            });
        }
    }
    
    // =====================
    // Navigation Scroll Effect
    // =====================
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // =====================
    // Mobile Menu Toggle
    // =====================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = mobileToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = mobileToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
    
    // =====================
    // Language Switcher
    // =====================
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            langButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const lang = this.textContent.toLowerCase();
            console.log(`Language switched to: ${lang}`);
            
            // In production, this would redirect to localized pages
            // or dynamically load translated content
            // window.location.href = `/${lang}/`;
        });
    });
    
    // =====================
    // Quote Form Handling
    // =====================
    const quoteForm = document.getElementById('quote-request-form');
    
    if (quoteForm) {
        // Set minimum date to today
        const moveDateInput = document.getElementById('move-date');
        if (moveDateInput) {
            const today = new Date().toISOString().split('T')[0];
            moveDateInput.setAttribute('min', today);
        }
        
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(quoteForm);
            const data = Object.fromEntries(formData.entries());
            
            // Validate form
            if (!validateQuoteForm(data)) {
                return;
            }
            
            // Show loading state
            const submitBtn = quoteForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                console.log('Form submitted:', data);
                
                // Show success message
                showNotification('Thank you! Your quote request has been sent. We\'ll respond within 2 hours.', 'success');
                
                // Reset form
                quoteForm.reset();
                
                // Restore button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
    
    function validateQuoteForm(data) {
        // Basic validation
        if (!data.name || !data.email || !data.phone || !data.service_type) {
            showNotification('Please fill in all required fields.', 'error');
            return false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return false;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(data.phone)) {
            showNotification('Please enter a valid phone number.', 'error');
            return false;
        }
        
        return true;
    }
    
    // =====================
    // Notification System
    // =====================
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
            color: white;
            padding: 15px 25px;
            border-radius: 5px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 10002;
            animation: slideIn 0.3s ease;
        `;
        
        // Add animation keyframes
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(400px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(400px); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
    
    // =====================
    // Smooth Scroll for Anchor Links
    // =====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // =====================
    // Testimonials Carousel (Simple Auto-Scroll)
    // =====================
    const testimonialsContainer = document.querySelector('.testimonials-carousel');
    
    if (testimonialsContainer) {
        let scrollPosition = 0;
        let scrollDirection = 1;
        
        // Optional: Auto-scroll testimonials on mobile
        // setInterval(() => {
        //     if (window.innerWidth < 768) {
        //         scrollPosition += scrollDirection * 2;
        //         testimonialsContainer.scrollLeft = scrollPosition;
        //         
        //         if (scrollPosition >= testimonialsContainer.scrollWidth - testimonialsContainer.clientWidth) {
        //             scrollDirection = -1;
        //         } else if (scrollPosition <= 0) {
        //             scrollDirection = 1;
        //         }
        //     }
        // }, 50);
    }
    
    // =====================
    // Location Pins Interaction
    // =====================
    const locationPins = document.querySelectorAll('.pin');
    
    locationPins.forEach(pin => {
        pin.addEventListener('click', function() {
            const city = this.getAttribute('data-city');
            showNotification(`Viewing services in ${city}`, 'info');
            // In production, redirect to city page
            // window.location.href = `/locations/${city.toLowerCase()}.html`;
        });
        
        // Add tooltip on hover
        pin.addEventListener('mouseenter', function() {
            const city = this.getAttribute('data-city');
            const tooltip = document.createElement('div');
            tooltip.className = 'pin-tooltip';
            tooltip.textContent = city;
            tooltip.style.cssText = `
                position: absolute;
                bottom: 100%;
                left: 50%;
                transform: translateX(-50%);
                background: #1B2A4A;
                color: white;
                padding: 5px 10px;
                border-radius: 3px;
                font-size: 12px;
                white-space: nowrap;
                pointer-events: none;
            `;
            this.appendChild(tooltip);
        });
        
        pin.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.pin-tooltip');
            if (tooltip) tooltip.remove();
        });
    });
    
    // =====================
    // Newsletter Form
    // =====================
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate subscription
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Subscribing...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                console.log('Newsletter subscription:', email);
                showNotification('Thanks for subscribing! Please check your email to confirm.', 'success');
                emailInput.value = '';
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
    
    // =====================
    // Service Cards Animation on Scroll
    // =====================
    const serviceCards = document.querySelectorAll('.service-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // =====================
    // Phone Number Click-to-Call Tracking
    // =====================
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('Phone call initiated:', this.getAttribute('href'));
            // Track in analytics
            // gtag('event', 'click', { event_category: 'Contact', event_label: 'Phone Call' });
        });
    });
    
    // =====================
    // Console Welcome Message
    // =====================
    console.log('%c🚚 Lachwerkmove', 'font-size: 24px; font-weight: bold; color: #FF6B35;');
    console.log('%cMoving with a smile since 2018', 'font-size: 14px; color: #1B2A4A;');
    console.log('%cInterested in working with us? Check out our careers page!', 'font-size: 12px; color: #666;');
    
});

// =====================
// Utility Functions
// =====================

// Format phone number
function formatPhoneNumber(phoneNumber) {
    // Remove all non-digits
    const cleaned = phoneNumber.replace(/\D/g, '');
    
    // Format based on length (adjust for different countries)
    if (cleaned.length === 10) {
        return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
    }
    
    return phoneNumber;
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
