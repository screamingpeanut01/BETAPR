// Smooth scrolling functionality
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile navigation toggle (if needed in future)
    const navbar = document.querySelector('.navbar');
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(15, 15, 15, 0.98)';
        } else {
            navbar.style.backgroundColor = 'rgba(15, 15, 15, 0.95)';
        }
    });
    
    // Active navigation link highlighting
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const sectionHeight = section.offsetHeight;
            if (sectionTop <= 100 && sectionTop + sectionHeight > 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
    
    // Demo tab functionality
    const demoTabs = document.querySelectorAll('.demo-tab');
    const demoScreens = document.querySelectorAll('.demo-screen');
    
    demoTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetDemo = this.getAttribute('data-demo');
            
            // Remove active class from all tabs and screens
            demoTabs.forEach(t => t.classList.remove('active'));
            demoScreens.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding screen
            this.classList.add('active');
            document.getElementById(`demo-${targetDemo}`).classList.add('active');
        });
    });
    
    // Interactive demo elements
    setupDemoInteractions();
    
    // Intersection Observer for animations
    setupScrollAnimations();
    
    // Hero stats counter animation
    animateCounters();
    
    // Interactive hover effects for cards
    setupCardHoverEffects();
});

// Demo interactions
function setupDemoInteractions() {
    // Demo feedback buttons
    const demoFeedbackBtns = document.querySelectorAll('.demo-feedback');
    demoFeedbackBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active state from siblings
            const siblings = this.parentNode.querySelectorAll('.demo-feedback');
            siblings.forEach(sibling => sibling.classList.remove('active'));
            
            // Add active state to clicked button
            this.classList.add('active');
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Demo save buttons
    const demoSaveBtns = document.querySelectorAll('.demo-save');
    demoSaveBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            
            // Change icon based on state
            if (this.classList.contains('active')) {
                this.textContent = '💾';
                this.style.color = 'var(--purple-secondary)';
                this.style.borderColor = 'var(--purple-primary)';
            } else {
                this.textContent = '💾';
                this.style.color = '';
                this.style.borderColor = '';
            }
        });
    });
    
    // Demo share buttons
    const demoShareBtns = document.querySelectorAll('.demo-share');
    demoShareBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animate button
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Show share feedback (could be expanded to actual sharing)
            showToast('공유 기능이 실행됩니다', 'info');
        });
    });
    
    // Demo toggle switches
    const demoToggles = document.querySelectorAll('.demo-toggle');
    demoToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
    
    // Demo add keyword button
    const addKeywordBtn = document.querySelector('.demo-add-keyword');
    if (addKeywordBtn) {
        addKeywordBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animate button
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            showToast('키워드 추가 기능입니다', 'info');
        });
    }
    
    // Demo read original button
    const readOriginalBtn = document.querySelector('.demo-read-original');
    if (readOriginalBtn) {
        readOriginalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animate button
            this.style.transform = 'translateY(-2px)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
            
            showToast('인앱 브라우저로 원문을 엽니다', 'info');
        });
    }
    
    // Demo feedback buttons in article view
    const demoFeedbackBtns2 = document.querySelectorAll('.demo-feedback-btn');
    demoFeedbackBtns2.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active from siblings
            const siblings = this.parentNode.querySelectorAll('.demo-feedback-btn');
            siblings.forEach(sibling => sibling.classList.remove('active'));
            
            // Add active to clicked
            this.classList.add('active');
            
            const isPositive = this.textContent.includes('👍');
            showToast(isPositive ? '피드백이 전송되었습니다' : '피드백이 전송되었습니다', 'success');
        });
    });
}

// Scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.problem-card, .feature-card, .solution-item, .timeline-item, .kpi-card, .vision-card'
    );
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// Counter animation for hero stats
function animateCounters() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                
                // Simple animation for text stats
                target.style.opacity = '0';
                setTimeout(() => {
                    target.style.transition = 'opacity 0.8s ease';
                    target.style.opacity = '1';
                }, 200);
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
}

// Card hover effects
function setupCardHoverEffects() {
    const cards = document.querySelectorAll('.problem-card, .feature-card, .kpi-card, .vision-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Flow step hover effects
    const flowSteps = document.querySelectorAll('.flow-step');
    flowSteps.forEach((step, index) => {
        step.addEventListener('mouseenter', function() {
            // Highlight the flow
            flowSteps.forEach((s, i) => {
                if (i <= index) {
                    s.style.borderColor = 'var(--purple-primary)';
                    s.style.boxShadow = '0 4px 14px rgba(139, 92, 246, 0.3)';
                }
            });
        });
        
        step.addEventListener('mouseleave', function() {
            flowSteps.forEach(s => {
                s.style.borderColor = '';
                s.style.boxShadow = '';
            });
        });
    });
}

// Toast notification system
function showToast(message, type = 'info') {
    // Create toast container if it doesn't exist
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        toastContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
        `;
        document.body.appendChild(toastContainer);
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.style.cssText = `
        background-color: var(--bg-secondary);
        border: 1px solid var(--border-primary);
        border-left: 4px solid var(--purple-primary);
        border-radius: var(--radius-lg);
        padding: var(--spacing-md);
        margin-bottom: var(--spacing-sm);
        box-shadow: var(--shadow-lg);
        transform: translateX(100%);
        opacity: 0;
        transition: all 0.3s ease;
        min-width: 300px;
        color: var(--text-primary);
    `;
    
    toast.textContent = message;
    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
        toast.style.opacity = '1';
    }, 10);
    
    // Animate out and remove
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        toast.style.opacity = '0';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// CTA button interactions
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary');
    
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (this.classList.contains('cta-primary')) {
                showToast('베타 알림 신청이 완료되었습니다!', 'success');
            } else {
                showToast('문의 페이지로 이동합니다', 'info');
            }
            
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background-color: rgba(255, 255, 255, 0.6);
                width: 100px;
                height: 100px;
                left: ${e.offsetX - 50}px;
                top: ${e.offsetY - 50}px;
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroVisual = document.querySelector('.hero-visual');
    
    if (heroVisual && scrolled < window.innerHeight) {
        heroVisual.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // ESC key to close any modals or overlays
    if (e.key === 'Escape') {
        // Could be used for modal closing in the future
    }
    
    // Arrow keys for demo navigation
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const activeDemoTab = document.querySelector('.demo-tab.active');
        if (activeDemoTab) {
            const allTabs = Array.from(document.querySelectorAll('.demo-tab'));
            const currentIndex = allTabs.indexOf(activeDemoTab);
            
            let nextIndex;
            if (e.key === 'ArrowLeft') {
                nextIndex = currentIndex > 0 ? currentIndex - 1 : allTabs.length - 1;
            } else {
                nextIndex = currentIndex < allTabs.length - 1 ? currentIndex + 1 : 0;
            }
            
            allTabs[nextIndex].click();
        }
    }
});

// Add custom cursor effect for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    const interactiveElements = document.querySelectorAll(
        'button, .nav-link, .demo-feedback, .demo-save, .demo-share, .demo-toggle'
    );
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            document.body.style.cursor = 'pointer';
        });
        
        element.addEventListener('mouseleave', function() {
            document.body.style.cursor = 'default';
        });
    });
});
