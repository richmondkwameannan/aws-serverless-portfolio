// ============================================
// VISITOR COUNTER - Serverless API Call
// ============================================

// IMPORTANT: Replace this URL with your actual API Gateway endpoint
const API_ENDPOINT = 'https://81fiu33r14.execute-api.us-east-1.amazonaws.com/default/update-count';

async function updateVisitorCount() {
    const counterElement = document.getElementById('visitor-count');
    
    if (!counterElement) return;

    try {
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        
        // Animate the number counting up
        animateCount(counterElement, 0, data.visitorCount, 800);
        
    } catch (error) {
        console.error('Visitor counter error:', error);
        counterElement.textContent = '—';
    }
}

function animateCount(element, start, end, duration) {
    const startTime = performance.now();
    
    function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic for smooth deceleration
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * eased);
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            element.textContent = end.toLocaleString();
        }
    }
    
    requestAnimationFrame(step);
}

// ============================================
// MOBILE NAVIGATION TOGGLE
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS (fallback)
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============================================
// INIT
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    updateVisitorCount();
});