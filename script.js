// Initialize GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Loading Screen Animation
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Hide loading screen with animation
    gsap.to(loadingScreen, {
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        onComplete: () => {
            loadingScreen.style.display = 'none';
            initAnimations();
        }
    });
});

// Initialize Three.js Product Model
function initThreeJS() {
    const container = document.getElementById('product-model');
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Create product geometry (smart device)
    const geometry = new THREE.BoxGeometry(2, 3, 0.2);
    const material = new THREE.MeshPhongMaterial({ 
        color: 0x667eea,
        transparent: true,
        opacity: 0.8,
        shininess: 100
    });
    const product = new THREE.Mesh(geometry, material);
    scene.add(product);

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xffd700, 1, 100);
    pointLight.position.set(-5, 5, 5);
    scene.add(pointLight);

    // Position camera
    camera.position.z = 5;

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        // Rotate product
        product.rotation.y += 0.01;
        product.rotation.x = Math.sin(Date.now() * 0.001) * 0.1;
        
        renderer.render(scene, camera);
    }

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

// Initialize all animations
function initAnimations() {
    // Hero section animations
    const heroTitle = document.querySelector('.hero-title');
    const titleLines = document.querySelectorAll('.title-line');
    const heroDescription = document.querySelector('.hero-description');
    const heroButtons = document.querySelector('.hero-buttons');
    const floatingElements = document.querySelectorAll('.float-element');

    // Animate title lines
    gsap.fromTo(titleLines, 
        { opacity: 0, y: 30 },
        { 
            opacity: 1, 
            y: 0, 
            duration: 1, 
            stagger: 0.3,
            ease: "power2.out"
        }
    );

    // Animate description
    gsap.fromTo(heroDescription,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 0.6, ease: "power2.out" }
    );

    // Animate buttons
    gsap.fromTo(heroButtons,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 0.9, ease: "power2.out" }
    );

    // Animate floating elements
    gsap.fromTo(floatingElements,
        { opacity: 0, scale: 0 },
        { 
            opacity: 1, 
            scale: 1, 
            duration: 0.8, 
            stagger: 0.2,
            delay: 1.2,
            ease: "back.out(1.7)"
        }
    );

    // Parallax effect for floating elements
    floatingElements.forEach(element => {
        const speed = element.getAttribute('data-speed') || 0.5;
        
        gsap.to(element, {
            y: -50,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
            delay: Math.random() * 2
        });
    });

    // Scroll-triggered animations
    gsap.fromTo('.feature-card',
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.features',
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Pricing cards animation
    gsap.fromTo('.pricing-card',
        { opacity: 0, y: 50, scale: 0.9 },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: '.pricing',
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Demo section animation
    gsap.fromTo('.demo-text',
        { opacity: 0, x: -50 },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.demo',
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        }
    );

    gsap.fromTo('.demo-video',
        { opacity: 0, x: 50 },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.demo',
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Contact section animation
    gsap.fromTo('.contact-info',
        { opacity: 0, x: -50 },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.contact',
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        }
    );

    gsap.fromTo('.contact-form',
        { opacity: 0, x: 50 },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.contact',
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Stats counter animation
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        const suffix = stat.textContent.replace(/[0-9]/g, '');
        
        gsap.fromTo(stat,
            { textContent: 0 },
            {
                textContent: target,
                duration: 2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: '.demo-stats',
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                },
                onUpdate: function() {
                    stat.textContent = Math.floor(this.targets()[0].textContent) + suffix;
                }
            }
        );
    });
}

// Navigation functionality
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        const spans = navToggle.querySelectorAll('span');
        spans.forEach((span, index) => {
            if (navMenu.classList.contains('active')) {
                if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) span.style.opacity = '0';
                if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                span.style.transform = 'none';
                span.style.opacity = '1';
            }
        });
    });

    // Enhanced smooth scrolling is now handled by initEnhancedSmoothScroll()

    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// YouTube Video player functionality for demo section
function initVideoPlayer() {
    const placeholder = document.getElementById('youtube-placeholder');
    const embedContainer = document.getElementById('youtube-embed');
    const demoPlayBtn = document.getElementById('demo-play-btn');
    const closeDemoBtn = document.getElementById('close-demo-video');
    const demoVideo = document.getElementById('demo-youtube-video');

    if (!placeholder || !embedContainer || !demoPlayBtn) return;

    // Convert YouTube URL to embed URL
    function getYouTubeEmbedUrl(url) {
        const videoId = url.match(/(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/watch\?.+&v=))([\w-]{11})/);
        return videoId ? `https://www.youtube.com/embed/${videoId[1]}?autoplay=1&rel=0&modestbranding=1` : url;
    }

    // Play YouTube video
    demoPlayBtn.addEventListener('click', () => {
        const videoUrl = 'https://youtu.be/1AJIp5vIlwk?si=z3MR-qr_9j4gjp0i';
        demoVideo.src = getYouTubeEmbedUrl(videoUrl);
        
        // Hide placeholder and show embed
        placeholder.style.display = 'none';
        embedContainer.style.display = 'block';
        
        // Animate the transition
        gsap.fromTo(embedContainer, 
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
        );
    });

    // Close YouTube video
    function closeDemoVideo() {
        // Stop the video
        demoVideo.src = '';
        
        // Show placeholder and hide embed
        embedContainer.style.display = 'none';
        placeholder.style.display = 'block';
        
        // Animate the transition
        gsap.fromTo(placeholder, 
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
        );
    }

    closeDemoBtn.addEventListener('click', closeDemoVideo);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && embedContainer.style.display === 'block') {
            closeDemoVideo();
        }
    });
}

// Contact form functionality
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Show success message (in real app, you'd send this to server)
        showNotification('Thank you! Your message has been sent successfully.', 'success');
        
        // Reset form
        form.reset();
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    gsap.to(notification, {
        x: 0,
        duration: 0.5,
        ease: "power2.out"
    });
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        gsap.to(notification, {
            x: 400,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => notification.remove()
        });
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            gsap.to(notification, {
                x: 400,
                duration: 0.3,
                ease: "power2.in",
                onComplete: () => notification.remove()
            });
        }
    }, 5000);
}

// Barba.js page transitions
function initBarbaJS() {
    barba.init({
        transitions: [{
            name: 'default-transition',
            leave(data) {
                return gsap.to(data.current.container, {
                    opacity: 0,
                    duration: 0.5,
                    ease: "power2.inOut"
                });
            },
            enter(data) {
                return gsap.fromTo(data.next.container,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.5, ease: "power2.inOut" }
                );
            }
        }],
        views: [{
            namespace: 'home',
            beforeEnter() {
                initAnimations();
            }
        }]
    });
}

// Intersection Observer for AOS-like animations
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);

    // Observe all elements with data-aos
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

// Cursor effects
function initCursorEffects() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: rgba(102, 126, 234, 0.5);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        mix-blend-mode: difference;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX - 10,
            y: e.clientY - 10,
            duration: 0.1
        });
    });

    // Hover effects
    document.querySelectorAll('a, button, .feature-card, .pricing-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 2, duration: 0.2 });
        });
        
        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, duration: 0.2 });
        });
    });
}

// Video Modal Functionality
function initVideoModal() {
    const modal = document.getElementById('video-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const watchDemoBtn = document.getElementById('watch-demo-btn');
    const modalVideo = document.getElementById('modal-video');
    
    if (!modal || !watchDemoBtn) return;
    
    // Convert YouTube URL to embed URL
    function getYouTubeEmbedUrl(url) {
        const videoId = url.match(/(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/watch\?.+&v=))([\w-]{11})/);
        return videoId ? `https://www.youtube.com/embed/${videoId[1]}?autoplay=1&rel=0&modestbranding=1` : url;
    }
    
    // Open modal
    watchDemoBtn.addEventListener('click', () => {
        const videoUrl = 'https://youtu.be/1AJIp5vIlwk?si=z3MR-qr_9j4gjp0i';
        modalVideo.src = getYouTubeEmbedUrl(videoUrl);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        modalVideo.src = '';
        document.body.style.overflow = 'auto';
    }
    
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Enhanced Smooth Scroll Function
function initEnhancedSmoothScroll() {
    // Use GSAP for smoother scrolling
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                gsap.to(window, {
                    scrollTo: { 
                        y: targetElement,
                        offsetY: 80 // Account for fixed navbar
                    },
                    duration: 1.2,
                    ease: "power2.out"
                });
                
                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                const navToggle = document.querySelector('.nav-toggle');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const spans = navToggle.querySelectorAll('span');
                    spans.forEach(span => {
                        span.style.transform = 'none';
                        span.style.opacity = '1';
                    });
                }
            }
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Three.js after a short delay to ensure DOM is ready
    setTimeout(initThreeJS, 100);
    
    initNavigation();
    initVideoPlayer();
    initContactForm();
    initIntersectionObserver();
    initCursorEffects();
    initVideoModal();
    initEnhancedSmoothScroll();
    
    // Initialize Barba.js for page transitions
    if (typeof barba !== 'undefined') {
        initBarbaJS();
    }
});

// Additional utility functions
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

// Smooth scroll to top functionality
function addScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', debounce(() => {
        if (window.scrollY > 500) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    }, 100));
    
    // Scroll to top on click
    scrollBtn.addEventListener('click', () => {
        gsap.to(window, {
            scrollTo: { y: 0 },
            duration: 1,
            ease: "power2.out"
        });
    });
}

// Initialize scroll to top
addScrollToTop();

// Performance optimization: Lazy load images
function initLazyLoading() {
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
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initLazyLoading();
