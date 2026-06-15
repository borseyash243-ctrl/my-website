// ========== ACTIVE NAVIGATION HIGHLIGHT ==========
document.addEventListener('DOMContentLoaded', function() {
    // Current page ka path detect karo
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    
    // Sabhi nav links me highlight karo
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });
    
    // Glowing effect initialize
    initGlowEffect();
});

// ========== GLOWING MOUSE EFFECT (Optional) ==========
function initGlowEffect() {
    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(0,212,255,0.05), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
        transition: 0.05s linear;
    `;
    document.body.appendChild(glow);
    
    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX - 150 + 'px';
        glow.style.top = e.clientY - 150 + 'px';
    });
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========== TYPEWRITER EFFECT (Hero ke liye optional) ==========
// Agar chahe toh add kar lena baad me