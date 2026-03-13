// ========================================
// BIRTHDAY WEBSITE JAVASCRIPT
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initFloatingHearts();
    initSmoothScroll();
    initFadeInAnimations();
    initFinaleHearts();
});

// ========================================
// FLOATING HEARTS ANIMATION
// ========================================

function initFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const heartEmojis = ['💗', '✨', '🌸', '💕', '💖', '🤍', '💓'];
    
    function createHeart() {
        const heart = document.createElement('span');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        // Random positioning
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        heart.style.animationDelay = (Math.random() * 2) + 's';
        
        container.appendChild(heart);
        
        // Remove heart after animation completes
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 12000);
    }
    
    // Create hearts periodically
    setInterval(createHeart, 800);
    
    // Create initial batch
    for (let i = 0; i < 5; i++) {
        setTimeout(createHeart, i * 300);
    }
}

// ========================================
// SMOOTH SCROLL FUNCTIONALITY
// ========================================

function initSmoothScroll() {
    const startBtn = document.getElementById('startBtn');
    
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Handle all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// FADE IN ANIMATIONS ON SCROLL
// ========================================

function initFadeInAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add staggered delay for elements in the same section
                const siblings = entry.target.parentElement.querySelectorAll('.fade-in');
                const index = Array.from(siblings).indexOf(entry.target);
                
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// ========================================
// FINALE SECTION HEARTS
// ========================================

function initFinaleHearts() {
    const finaleSection = document.getElementById('finale');
    const finaleHeartsContainer = document.getElementById('finaleHearts');
    const heartEmojis = ['💕', '💖', '💗', '❤️', '🤍', '💓'];
    
    if (!finaleSection || !finaleHeartsContainer) return;
    
    let isFinaleVisible = false;
    let heartInterval = null;
    
    function createFinaleHeart() {
        const heart = document.createElement('span');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
        heart.style.animationDelay = '0s';
        
        finaleHeartsContainer.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 10000);
    }
    
    // Observer for finale section
    const finaleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isFinaleVisible) {
                isFinaleVisible = true;
                
                // Create initial burst of hearts
                for (let i = 0; i < 10; i++) {
                    setTimeout(createFinaleHeart, i * 150);
                }
                
                // Continue creating hearts
                heartInterval = setInterval(createFinaleHeart, 400);
            } else if (!entry.isIntersecting && isFinaleVisible) {
                isFinaleVisible = false;
                if (heartInterval) {
                    clearInterval(heartInterval);
                    heartInterval = null;
                }
            }
        });
    }, { threshold: 0.3 });
    
    finaleObserver.observe(finaleSection);
}

// ========================================
// GALLERY LIGHTBOX (OPTIONAL ENHANCEMENT)
// ========================================

function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const caption = this.querySelector('.gallery-overlay p');
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <img src="${img.src}" alt="${img.alt}">
                    <p>${caption ? caption.textContent : ''}</p>
                    <button class="lightbox-close">×</button>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            // Close functionality
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                    lightbox.remove();
                    document.body.style.overflow = '';
                }
            });
            
            // Animate in
            requestAnimationFrame(() => {
                lightbox.classList.add('active');
            });
        });
    });
}

// ========================================
// PARALLAX EFFECT FOR HERO
// ========================================

function initParallax() {
    const hero = document.querySelector('.hero');
    
    if (!hero) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;
        
        if (scrolled < heroHeight) {
            const opacity = 1 - (scrolled / heroHeight) * 0.5;
            const transform = scrolled * 0.3;
            
            hero.style.opacity = opacity;
            hero.querySelector('.hero-content').style.transform = `translateY(${transform}px)`;
        }
    });
}

// Initialize parallax if desired
// initParallax();

// ========================================
// AUDIO PLAYER ENHANCEMENT
// ========================================

document.querySelectorAll('.voice-card audio').forEach(audio => {
    audio.addEventListener('play', function() {
        // Pause other audio elements
        document.querySelectorAll('.voice-card audio').forEach(other => {
            if (other !== audio) {
                other.pause();
            }
        });
        
        // Add playing state to parent card
        this.closest('.voice-card').classList.add('playing');
    });
    
    audio.addEventListener('pause', function() {
        this.closest('.voice-card').classList.remove('playing');
    });
    
    audio.addEventListener('ended', function() {
        this.closest('.voice-card').classList.remove('playing');
    });
});

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Reduce animations when page is not visible
document.addEventListener('visibilitychange', () => {
    const floatingContainer = document.getElementById('floatingHearts');
    
    if (document.hidden) {
        if (floatingContainer) {
            floatingContainer.style.display = 'none';
        }
    } else {
        if (floatingContainer) {
            floatingContainer.style.display = 'block';
        }
    }
});

// ========================================
// LOADING SCREEN (OPTIONAL)
// ========================================

function initLoadingScreen() {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-heart">💖</div>
            <p>Loading something special...</p>
        </div>
    `;
    
    document.body.prepend(loader);
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('fade-out');
            setTimeout(() => loader.remove(), 500);
        }, 1000);
    });
}

// Uncomment to enable loading screen
// initLoadingScreen();
