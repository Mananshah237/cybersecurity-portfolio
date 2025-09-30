// Main JavaScript for Cybersecurity Portfolio
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initTypedText();
    initScrollAnimations();
    initSecurityDashboard();
    initSkillBars();
    initProjectCarousel();
    initMobileMenu();
    initNetworkNodes();
}

// Typed.js initialization for hero text
function initTypedText() {
    const typed = new Typed('#typed-text', {
        strings: [
            '> Initializing security protocols...',
            '> Scanning for vulnerabilities...',
            '> Implementing defensive measures...',
            '> Cybersecurity specialist ready.',
            '> Protecting digital assets 24/7.'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '_'
    });
}

// Scroll animations using Anime.js
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Animate elements with stagger
                const children = entry.target.querySelectorAll('.project-card, .skill-bar, .network-node');
                if (children.length > 0) {
                    anime({
                        targets: children,
                        opacity: [0, 1],
                        translateY: [20, 0],
                        delay: anime.stagger(100),
                        duration: 600,
                        easing: 'easeOutQuart'
                    });
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
}

// Security Dashboard functionality
function initSecurityDashboard() {
    const metrics = {
        threatsBlocked: 1247,
        vulnerabilities: 23,
        incidents: 0,
        uptime: 99.8
    };

    // Animate counters
    Object.keys(metrics).forEach(key => {
        const element = document.getElementById(key.replace(/([A-Z])/g, '-$1').toLowerCase());
        if (element) {
            animateCounter(element, metrics[key]);
        }
    });

    // Initialize threat feed
    initThreatFeed();

    // Update metrics periodically
    setInterval(updateSecurityMetrics, 5000);
}

function animateCounter(element, target) {
    anime({
        targets: { value: 0 },
        value: target,
        duration: 2000,
        easing: 'easeOutQuart',
        update: function(anim) {
            element.textContent = Math.round(anim.animatables[0].target.value);
        }
    });
}

function initThreatFeed() {
    const threatFeed = document.getElementById('threat-feed');
    const threats = [
        '[SECURE] All systems operational',
        '[INFO] Firewall rules updated successfully',
        '[ALERT] Suspicious activity detected and blocked',
        '[SECURE] Vulnerability scan completed - no issues found',
        '[INFO] Security patches applied successfully',
        '[SECURE] Network intrusion prevention active',
        '[INFO] Threat intelligence feed updated',
        '[SECURE] Multi-factor authentication enforced'
    ];

    let threatIndex = 0;
    
    setInterval(() => {
        const newThreat = document.createElement('div');
        newThreat.className = 'text-matrix-green';
        newThreat.textContent = threats[threatIndex];
        
        threatFeed.appendChild(newThreat);
        
        // Animate in
        anime({
            targets: newThreat,
            opacity: [0, 1],
            translateX: [-20, 0],
            duration: 300,
            easing: 'easeOutQuart'
        });

        // Remove old threats (keep only last 5)
        while (threatFeed.children.length > 5) {
            threatFeed.removeChild(threatFeed.firstChild);
        }

        threatIndex = (threatIndex + 1) % threats.length;
    }, 3000);
}

function updateSecurityMetrics() {
    // Simulate real-time updates
    const threatsBlocked = document.getElementById('threats-blocked');
    const currentValue = parseInt(threatsBlocked.textContent);
    
    anime({
        targets: { value: currentValue },
        value: currentValue + Math.floor(Math.random() * 5) + 1,
        duration: 1000,
        easing: 'easeOutQuart',
        update: function(anim) {
            threatsBlocked.textContent = Math.round(anim.animatables[0].target.value);
        }
    });
}

// Skill bars animation
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                anime({
                    targets: entry.target,
                    width: width + '%',
                    duration: 1500,
                    easing: 'easeOutQuart'
                });
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// Project carousel initialization
function initProjectCarousel() {
    const carousel = document.getElementById('projects-carousel');
    if (carousel) {
        new Splide(carousel, {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            breakpoints: {
                1024: { perPage: 2 },
                768: { perPage: 1 }
            }
        }).mount();
    }
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // Create mobile menu if it doesn't exist
            let mobileMenu = document.getElementById('mobile-menu');
            if (!mobileMenu) {
                mobileMenu = createMobileMenu();
                nav.appendChild(mobileMenu);
            }
            
            // Toggle menu
            mobileMenu.classList.toggle('hidden');
        });
    }
}

function createMobileMenu() {
    const mobileMenu = document.createElement('div');
    mobileMenu.id = 'mobile-menu';
    mobileMenu.className = 'md:hidden bg-steel-gray border-t border-cyber-blue';
    mobileMenu.innerHTML = `
        <div class="px-6 py-4 space-y-4">
            <a href="#home" class="block nav-link">Home</a>
            <a href="portfolio.html" class="block nav-link">Portfolio</a>
            <a href="about.html" class="block nav-link">About</a>
            <a href="contact.html" class="block nav-link">Contact</a>
        </div>
    `;
    return mobileMenu;
}

// Network nodes interaction
function initNetworkNodes() {
    const networkNodes = document.querySelectorAll('.network-node');
    
    networkNodes.forEach(node => {
        node.addEventListener('click', (e) => {
            const nodeType = e.target.getAttribute('data-node');
            showNodeInfo(nodeType, e.target);
        });
        
        node.addEventListener('mouseenter', (e) => {
            anime({
                targets: e.target,
                scale: 1.3,
                duration: 200,
                easing: 'easeOutQuart'
            });
        });
        
        node.addEventListener('mouseleave', (e) => {
            anime({
                targets: e.target,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuart'
            });
        });
    });
}

function showNodeInfo(nodeType, element) {
    const nodeInfo = {
        server: {
            name: 'Secure Server',
            status: 'Online',
            threats: '0',
            uptime: '99.9%'
        },
        firewall: {
            name: 'Next-Gen Firewall',
            status: 'Active',
            rules: '247',
            blocked: '1,247'
        },
        client: {
            name: 'Client Endpoint',
            status: 'Protected',
            scans: 'Clean',
            lastUpdate: '2 min ago'
        }
    };

    const info = nodeInfo[nodeType];
    if (!info) return;

    // Create tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'absolute z-50 bg-steel-gray border border-cyber-blue rounded-lg p-4 text-sm';
    tooltip.style.left = element.offsetLeft + 30 + 'px';
    tooltip.style.top = element.offsetTop - 10 + 'px';
    
    tooltip.innerHTML = `
        <div class="font-bold text-cyber-blue mb-2">${info.name}</div>
        ${Object.entries(info).slice(1).map(([key, value]) => 
            `<div class="flex justify-between"><span class="text-muted-gray">${key}:</span><span class="text-matrix-green">${value}</span></div>`
        ).join('')}
    `;

    element.parentElement.appendChild(tooltip);

    // Animate in
    anime({
        targets: tooltip,
        opacity: [0, 1],
        translateY: [-10, 0],
        duration: 300,
        easing: 'easeOutQuart'
    });

    // Remove after delay
    setTimeout(() => {
        anime({
            targets: tooltip,
            opacity: [1, 0],
            duration: 200,
            complete: () => tooltip.remove()
        });
    }, 3000);
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Smooth scrolling for navigation links
document.addEventListener('click', (e) => {
    if (e.target.matches('.nav-link[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        scrollToSection(targetId);
    }
});

// Add loading animation
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        anime({
            targets: loader,
            opacity: [1, 0],
            duration: 500,
            complete: () => loader.remove()
        });
    }
    
    // Initial page animations
    anime({
        targets: '.reveal',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(200),
        duration: 800,
        easing: 'easeOutQuart'
    });
});

// Terminal-style console messages
console.log(`
██████╗ ██╗██╗  ██╗ █████╗ ███████╗████████╗
██╔══██╗██║╚██╗██╔╝██╔══██╗██╔════╝╚══██╔══╝
██████╔╝██║ ╚███╔╝ ███████║█████╗     ██║   
██╔═══╝ ██║ ██╔██╗ ██╔══██║██╔══╝     ██║   
██║     ██║██╔╝ ██╗██║  ██║██║        ██║   
╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝        ╚═╝   

🔒 Cybersecurity Portfolio Loaded
🔐 All security protocols active
🛡️  Ready for secure browsing
`);

// Security-themed easter egg
let konamiCode = [];
const correctCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > correctCode.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === correctCode.join(',')) {
        showSecurityEasterEgg();
        konamiCode = [];
    }
});

function showSecurityEasterEgg() {
    const easterEgg = document.createElement('div');
    easterEgg.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90';
    easterEgg.innerHTML = `
        <div class="text-center">
            <div class="text-6xl mb-4">🔓</div>
            <h2 class="font-orbitron text-3xl font-bold text-matrix-green mb-4">SECURITY EASTER EGG UNLOCKED!</h2>
            <p class="text-cyber-blue mb-6">You've discovered the developer's secret console!</p>
            <div class="font-mono text-sm text-left bg-steel-gray p-4 rounded-lg max-w-md">
                <div class="text-matrix-green">> Access granted to security vault</div>
                <div class="text-cyber-blue">> Loading advanced penetration tools...</div>
                <div class="text-warning-amber">> Initiating stealth mode protocols</div>
                <div class="text-soft-white">> Welcome to the cybersecurity matrix</div>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="cyber-btn mt-6">
                Continue Secure Browsing
            </button>
        </div>
    `;
    
    document.body.appendChild(easterEgg);
    
    anime({
        targets: easterEgg,
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutQuart'
    });
}

// Performance monitoring
const performanceObserver = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
        if (entry.entryType === 'navigation') {
            console.log(`🚀 Page loaded in ${entry.loadEventEnd - entry.loadEventStart}ms`);
        }
    });
});

if ('PerformanceObserver' in window) {
    performanceObserver.observe({ entryTypes: ['navigation'] });
}