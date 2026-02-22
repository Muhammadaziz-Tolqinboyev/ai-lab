// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initThemeSwitcher();
    initLanguageSwitcher();
    initMobileMenu();
    initLanguage(); // From translations.js
    addPageLoadAnimation();
});

// ===== THEME SWITCHER =====
function initThemeSwitcher() {
    const themeBtn = document.getElementById('themeBtn');
    const body = document.body;
    
    // Load saved theme or default to 'brown'
    let currentTheme = localStorage.getItem('theme') || 'brown';
    body.className = `theme-${currentTheme}`;
    loadVideoBackground(currentTheme);
    
    themeBtn.addEventListener('click', () => {
        // Cycle through 7 themes: brown -> cyan -> purple -> red -> black -> green -> white -> brown
        const themes = ['brown', 'cyan', 'purple', 'red', 'black', 'green', 'white'];
        const currentIndex = themes.indexOf(currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        currentTheme = themes[nextIndex];
        
        // Apply theme with smooth transition
        body.style.opacity = '0.95';
        setTimeout(() => {
            body.className = `theme-${currentTheme}`;
            localStorage.setItem('theme', currentTheme);
            loadVideoBackground(currentTheme);
            body.style.opacity = '1';
        }, 150);
        
        // Add rotation animation
        themeBtn.style.transform = 'rotate(180deg)';
        setTimeout(() => {
            themeBtn.style.transform = '';
        }, 300);
    });
}

// ===== VIDEO BACKGROUND LOADER =====
function loadVideoBackground(theme) {
    const videoBackground = document.getElementById('videoBackground');
    const bgVideo = document.getElementById('bgVideo');
    
    if (!videoBackground || !bgVideo) return;
    
    // Video paths for each theme (7 тем)
    const videoMap = {
        'brown': 'backgrounds/brown-space.mp4',
        'cyan': 'backgrounds/cyan-space.mp4',
        'purple': 'backgrounds/purple-space.mp4',
        'red': 'backgrounds/red-space.mp4',
        'black': 'backgrounds/black-space.mp4',
        'green': 'backgrounds/green-space.mp4',
        'white': 'backgrounds/white-space.mp4'
    };
    
    const videoPath = videoMap[theme];
    
    // Fade out current video
    videoBackground.classList.remove('active');
    
    // Check if video file exists and load it
    setTimeout(() => {
        const testVideo = document.createElement('video');
        testVideo.src = videoPath;
        
        testVideo.onloadeddata = function() {
            // Video exists, load it
            bgVideo.src = videoPath;
            bgVideo.load();
            bgVideo.play().then(() => {
                videoBackground.classList.add('active');
            }).catch(err => {
                console.log('Video autoplay prevented:', err);
            });
        };
        
        testVideo.onerror = function() {
            // Video doesn't exist, just use gradient background
            videoBackground.classList.remove('active');
        };
    }, 300);
}

// ===== LANGUAGE SWITCHER =====
function initLanguageSwitcher() {
    const langBtn = document.getElementById('langBtn');
    const langMenu = document.getElementById('langMenu');
    const langOptions = langMenu.querySelectorAll('[data-lang]');
    
    // Toggle language menu
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!langBtn.contains(e.target) && !langMenu.contains(e.target)) {
            langMenu.classList.remove('active');
        }
    });
    
    // Handle language selection
    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            const selectedLang = option.getAttribute('data-lang');
            
            // Save and apply language
            localStorage.setItem('selectedLanguage', selectedLang);
            applyTranslations(selectedLang);
            updateLanguageDisplay(selectedLang);
            
            // Close menu
            langMenu.classList.remove('active');
            
            // Add subtle animation
            document.body.style.opacity = '0.8';
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 200);
        });
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenuBtn.contains(e.target) && !navMenu.contains(e.target)) {
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// ===== PAGE LOAD ANIMATION =====
function addPageLoadAnimation() {
    // Add initial fade-in effect
    document.body.style.opacity = '0';
    
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease-in-out';
        document.body.style.opacity = '1';
    }, 100);
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== PARALLAX EFFECT ON SCROLL (Optional Enhancement) =====
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const heroSection = document.querySelector('.hero-section');
            
            if (heroSection) {
                heroSection.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroSection.style.opacity = 1 - (scrolled / 800);
            }
            
            ticking = false;
        });
        
        ticking = true;
    }
});