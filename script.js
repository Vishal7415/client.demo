// ===== MOBILE MENU TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
            nav.style.flexDirection = 'column';
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.right = '0';
            nav.style.backgroundColor = 'white';
            nav.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
            nav.style.padding = '20px';
            nav.style.zIndex = '1000';
        });
    }
});

// ===== FAQ ACCORDION =====
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            question.addEventListener('click', function() {
                // Close other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        otherItem.querySelector('.faq-answer').style.display = 'none';
                    }
                });
                
                // Toggle current FAQ item
                item.classList.toggle('active');
                answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
            });
        }
    });
});

// ===== YEAR TABS FOR RESULTS PAGE =====
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const yearContents = document.querySelectorAll('.year-content');
    
    if (tabButtons.length > 0 && yearContents.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const targetYear = this.getAttribute('data-year');
                
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                yearContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button and corresponding content
                this.classList.add('active');
                const targetContent = document.getElementById(targetYear);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }
});

// ===== CONTACT FORM SUBMISSION =====
document.addEventListener('DOMContentLoaded', function() {
    const inquiryForm = document.getElementById('inquiryForm');
    
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {
                name: formData.get('name'),
                phone: formData.get('phone'),
                email: formData.get('email'),
                course: formData.get('course'),
                message: formData.get('message'),
                whatsapp: formData.get('whatsapp') ? 'Yes' : 'No'
            };
            
            // Validate phone number
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(data.phone)) {
                alert('Please enter a valid 10-digit phone number');
                return;
            }
            
            // Show success message
            alert('Thank you for your inquiry! We will contact you within 24 hours to schedule your free demo class.');
            
            // Reset form
            this.reset();
            
            // In a real application, you would send this data to your server
            console.log('Form submitted:', data);
            
            // You could also send to Google Sheets, email, or other backend service
            // Example: sendToServer(data);
        });
    }
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ===== SCROLL TO TOP BUTTON =====
document.addEventListener('DOMContentLoaded', function() {
    // Create scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        width: 50px;
        height: 50px;
        background-color: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 18px;
        cursor: pointer;
        z-index: 999;
        display: none;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'flex';
            scrollToTopBtn.style.alignItems = 'center';
            scrollToTopBtn.style.justifyContent = 'center';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top when clicked
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.backgroundColor = 'var(--primary-dark)';
        this.style.transform = 'scale(1.1)';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.backgroundColor = 'var(--primary-color)';
        this.style.transform = 'scale(1)';
    });
});

// ===== LAZY LOADING FOR IMAGES =====
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        img.classList.add('lazy');
        imageObserver.observe(img);
    });
});

// ===== ANIMATION ON SCROLL =====
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.fade-in-up');
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animationObserver.observe(element);
    });
});

// ===== COUNTER ANIMATION FOR STATISTICS =====
document.addEventListener('DOMContentLoaded', function() {
    const counters = document.querySelectorAll('.stat-number, .count');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.innerText.replace(/\D/g, ''));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60 FPS
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current) + (counter.innerText.includes('+') ? '+' : '');
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target + (counter.innerText.includes('+') ? '+' : '');
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
});

// ===== WHATSAPP SHARE FUNCTION =====
function shareOnWhatsApp(message) {
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// ===== PHONE CALL FUNCTION =====
function makeCall(phoneNumber) {
    window.location.href = `tel:${phoneNumber}`;
}

// ===== COOKIE CONSENT (if needed) =====
document.addEventListener('DOMContentLoaded', function() {
    // Check if user has already consented
    if (!localStorage.getItem('cookieConsent')) {
        // Create cookie consent banner
        const cookieBanner = document.createElement('div');
        cookieBanner.className = 'cookie-banner';
        cookieBanner.style.cssText = `
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background-color: var(--text-dark);
            color: white;
            padding: 20px;
            z-index: 10000;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 20px;
        `;
        
        cookieBanner.innerHTML = `
            <div>
                <p>We use cookies to improve your experience on our website. By continuing to browse, you agree to our privacy policy.</p>
            </div>
            <div>
                <button id="acceptCookies" class="btn btn-primary">Accept</button>
                <button id="declineCookies" class="btn btn-secondary">Decline</button>
            </div>
        `;
        
        document.body.appendChild(cookieBanner);
        
        // Add event listeners
        document.getElementById('acceptCookies').addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'accepted');
            document.body.removeChild(cookieBanner);
        });
        
        document.getElementById('declineCookies').addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'declined');
            document.body.removeChild(cookieBanner);
        });
    }
});

// ===== EXIT INTENT POPUP (if needed) =====
document.addEventListener('DOMContentLoaded', function() {
    let mouseLeaveTimer;
    
    document.addEventListener('mouseleave', function(e) {
        if (e.clientY <= 0) {
            mouseLeaveTimer = setTimeout(function() {
                if (!localStorage.getItem('exitIntentShown')) {
                    showExitIntentPopup();
                    localStorage.setItem('exitIntentShown', 'true');
                }
            }, 500);
        }
    });
    
    document.addEventListener('mouseenter', function() {
        clearTimeout(mouseLeaveTimer);
    });
});

function showExitIntentPopup() {
    const popup = document.createElement('div');
    popup.className = 'exit-intent-popup';
    popup.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 40px;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        z-index: 10000;
        max-width: 500px;
        text-align: center;
    `;
    
    popup.innerHTML = `
        <h2>Wait! Don't miss this opportunity!</h2>
        <p>Book your free demo class now and get special discount on early admission.</p>
        <div style="margin-top: 20px;">
            <a href="tel:+919876543210" class="btn btn-primary">Call Now</a>
            <button id="closePopup" class="btn btn-secondary">Close</button>
        </div>
    `;
    
    document.body.appendChild(popup);
    
    document.getElementById('closePopup').addEventListener('click', function() {
        document.body.removeChild(popup);
    });
}

// ===== GOOGLE ANALYTICS TRACKING (placeholder) =====
function trackEvent(category, action, label) {
    // This would integrate with Google Analytics
    console.log('Event tracked:', { category, action, label });
    
    // Example: gtag('event', action, {
    //     'event_category': category,
    //     'event_label': label
    // });
}

// ===== FORM VALIDATION HELPERS =====
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
}

function validateName(name) {
    return name.trim().length >= 2;
}

// ===== UTILITY FUNCTIONS =====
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

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('Blood Nursing Academy website loaded successfully!');
    
    // Track page view
    trackEvent('Page', 'View', window.location.pathname);
    
    // Add loading complete class
    document.body.classList.add('loaded');
});
