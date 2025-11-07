// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Observe steps
document.querySelectorAll('.step').forEach((step, index) => {
    step.style.opacity = '0';
    step.style.transform = 'translateY(30px)';
    step.style.transition = `all 0.6s ease ${index * 0.2}s`;
    observer.observe(step);
});

// Parallax effect for hero visual
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        heroVisual.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Animated counter for stats
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

        const value = Math.floor(progress * (end - start) + start);
        const text = element.textContent;

        if (text.includes('M+')) {
            element.textContent = value + 'M+';
        } else if (text.includes('★')) {
            element.textContent = (start + (progress * (end - start))).toFixed(1) + '★';
        } else if (text.includes('+')) {
            element.textContent = value + '+';
        }

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Observe stats and animate when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const statNumbers = entry.target.querySelectorAll('.stat-number');

            statNumbers.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('M+')) {
                    animateValue(stat, 0, 10, 2000);
                } else if (text.includes('★')) {
                    animateValue(stat, 0, 4.9, 2000);
                } else if (text.includes('+')) {
                    animateValue(stat, 0, 150, 2000);
                }
            });
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Add hover effect to browser window
const browserWindow = document.querySelector('.browser-window');
if (browserWindow) {
    browserWindow.addEventListener('mouseenter', () => {
        browserWindow.style.transform = 'scale(1.02) translateY(-5px)';
        browserWindow.style.transition = 'transform 0.4s ease';
    });

    browserWindow.addEventListener('mouseleave', () => {
        browserWindow.style.transform = 'scale(1) translateY(0)';
    });
}

// Typing animation for chat bubble
function startTypingAnimation() {
    const typingBubble = document.querySelector('.bubble.typing');
    if (typingBubble) {
        setInterval(() => {
            typingBubble.style.opacity = typingBubble.style.opacity === '0' ? '1' : '0';
        }, 3000);
    }
}

// Initialize typing animation
setTimeout(startTypingAnimation, 1000);

// Add new chat bubbles periodically (demo)
let chatCount = 0;
function addChatBubble() {
    const chatBubbles = document.querySelector('.chat-bubbles');
    const typingBubble = document.querySelector('.bubble.typing');

    if (chatBubbles && chatCount < 2) {
        const messages = [
            { type: 'user', text: 'Help me plan a trip to Paris' },
            { type: 'ai', text: "I'll help you plan an amazing trip! Based on the current page, I see you're interested in historical sites..." }
        ];

        setTimeout(() => {
            const newBubble = document.createElement('div');
            newBubble.className = `bubble ${messages[chatCount].type}`;
            newBubble.textContent = messages[chatCount].text;
            newBubble.style.opacity = '0';

            if (typingBubble) {
                chatBubbles.insertBefore(newBubble, typingBubble);
            } else {
                chatBubbles.appendChild(newBubble);
            }

            setTimeout(() => {
                newBubble.style.opacity = '1';
            }, 100);

            chatCount++;
        }, chatCount * 4000 + 3000);
    }
}

// Start demo chat animation
setTimeout(addChatBubble, 2000);

// Feature card tilt effect
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// Gradient animation on scroll
let gradientPosition = 0;
window.addEventListener('scroll', () => {
    gradientPosition += 0.5;
    document.querySelectorAll('.gradient-text').forEach(element => {
        element.style.backgroundPosition = `${gradientPosition}px`;
    });
});

// Privacy shield animation
const shield = document.querySelector('.shield-container');
if (shield) {
    const shieldObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                shield.style.animation = 'float 4s ease-in-out infinite';
            }
        });
    }, { threshold: 0.5 });

    shieldObserver.observe(shield);
}

// Mobile menu toggle (for future enhancement)
const createMobileMenu = () => {
    const navLinks = document.querySelector('.nav-links');
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '☰';
    mobileMenuBtn.style.display = 'none';
    mobileMenuBtn.style.fontSize = '1.5rem';
    mobileMenuBtn.style.background = 'none';
    mobileMenuBtn.style.border = 'none';
    mobileMenuBtn.style.cursor = 'pointer';

    if (window.innerWidth <= 768) {
        mobileMenuBtn.style.display = 'block';
    }

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.querySelector('.nav-content').insertBefore(
        mobileMenuBtn,
        navLinks
    );
};

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
        const mobileBtn = document.querySelector('.mobile-menu-btn');
        if (mobileBtn) {
            mobileBtn.style.display = 'block';
        }
    }
});

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Add cursor trail effect for hero section (optional)
const createCursorTrail = () => {
    const hero = document.querySelector('.hero');
    let dots = [];

    hero.addEventListener('mousemove', (e) => {
        const dot = document.createElement('div');
        dot.style.position = 'absolute';
        dot.style.width = '4px';
        dot.style.height = '4px';
        dot.style.borderRadius = '50%';
        dot.style.background = 'rgba(102, 126, 234, 0.5)';
        dot.style.left = e.pageX + 'px';
        dot.style.top = e.pageY + 'px';
        dot.style.pointerEvents = 'none';
        dot.style.transition = 'opacity 0.5s ease';

        hero.appendChild(dot);
        dots.push(dot);

        setTimeout(() => {
            dot.style.opacity = '0';
        }, 100);

        setTimeout(() => {
            dot.remove();
            dots = dots.filter(d => d !== dot);
        }, 600);

        // Limit number of dots
        if (dots.length > 20) {
            const oldDot = dots.shift();
            oldDot.remove();
        }
    });
};

// Performance optimization: use requestAnimationFrame for smooth animations
let ticking = false;
function optimizedScroll() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Perform scroll-based animations here
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', optimizedScroll);

// Console welcome message
console.log('%c🚀 Welcome to Atlas!', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cThe AI-powered browser for the modern web', 'font-size: 14px; color: #64748b;');

// Error handling
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.message);
});

// Service worker registration (for PWA support - optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to register service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}
