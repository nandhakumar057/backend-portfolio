// DOM Elements
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const scrollToTopBtn = document.getElementById('scroll-to-top');
const contactForm = document.getElementById('contact-form');
const downloadResumeBtn = document.getElementById('download-resume');
const previewResumeBtn = document.getElementById('preview-resume');
const resumePreview = document.getElementById('resume-preview');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        scrollToTopBtn.classList.add('visible');
    } else {
        navbar.classList.remove('scrolled');
        scrollToTopBtn.classList.remove('visible');
    }
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll to top functionality
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Active navigation link based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Animate skill bars when they come into view
const animateSkillBars = () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible && bar.style.width === '0px' || !bar.style.width) {
            const progress = bar.getAttribute('data-progress');
            setTimeout(() => {
                bar.style.width = progress + '%';
            }, 200);
        }
    });
};

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Animate skill bars if skills section is visible
            if (entry.target.classList.contains('skills')) {
                animateSkillBars();
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.project-card, .certification-card, .education-card, .experience-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Observe skills section for skill bar animation
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
});

// Contact form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission (replace with actual implementation)
    showNotification('Thank you for your message! I will get back to you soon.', 'success');
    contactForm.reset();
});

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Resume download functionality
downloadResumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Create a sample resume PDF (in a real implementation, this would be an actual file)
    const resumeContent = `
        NANDHA - ENGINEERING STUDENT PORTFOLIO
        
        CONTACT:
        Email: nandha@example.com
        Phone: +91 98765 43210
        Location: Chennai, India
        
        EDUCATION:
        Bachelor of Engineering in Computer Science
        College of Engineering | 2021 - 2025 (Expected)
        CGPA: 8.5/10
        
        SKILLS:
        Programming: C, Java, Python, JavaScript
        Web Development: HTML5, CSS3, React (Basic)
        Tools: Git, VS Code, SQL, GitHub
        
        PROJECTS:
        1. E-Commerce Platform - Full-stack web application
        2. Task Management System - React and Node.js application
        3. Data Analytics Dashboard - Python and Flask
        
        CERTIFICATIONS:
        - Python for Data Science (Coursera, 2023)
        - Full Stack Web Development (Udemy, 2023)
        - Cloud Computing Fundamentals (AWS Academy, 2024)
    `;
    
    // Create a blob and download
    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Nandha_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification('Resume downloaded successfully!', 'success');
});

// Resume preview functionality
previewResumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    const resumeContent = `
        <div style="padding: 2rem; background: white; color: black; max-width: 800px; margin: 0 auto;">
            <h1 style="text-align: center; color: #3b82f6; margin-bottom: 2rem;">NANDHA</h1>
            <h2 style="text-align: center; color: #666; margin-bottom: 2rem;">Engineering Student | Aspiring Developer</h2>
            
            <hr style="margin: 2rem 0; border: 1px solid #ddd;">
            
            <h3 style="color: #3b82f6; margin-bottom: 1rem;">Contact Information</h3>
            <p><strong>Email:</strong> nandha@example.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Location:</strong> Chennai, India</p>
            
            <h3 style="color: #3b82f6; margin: 2rem 0 1rem 0;">Education</h3>
            <p><strong>Bachelor of Engineering in Computer Science</strong></p>
            <p>College of Engineering | 2021 - 2025 (Expected)</p>
            <p>CGPA: 8.5/10</p>
            
            <h3 style="color: #3b82f6; margin: 2rem 0 1rem 0;">Technical Skills</h3>
            <p><strong>Programming Languages:</strong> C, Java, Python, JavaScript</p>
            <p><strong>Web Development:</strong> HTML5, CSS3, React (Basic)</p>
            <p><strong>Tools & Technologies:</strong> Git, VS Code, SQL, GitHub</p>
            
            <h3 style="color: #3b82f6; margin: 2rem 0 1rem 0;">Projects</h3>
            <p><strong>1. E-Commerce Platform</strong> - Full-featured e-commerce website with user authentication, product catalog, and payment integration.</p>
            <p><strong>2. Task Management System</strong> - Comprehensive task management application with real-time notifications.</p>
            <p><strong>3. Data Analytics Dashboard</strong> - Interactive dashboard for data visualization and business intelligence.</p>
            
            <h3 style="color: #3b82f6; margin: 2rem 0 1rem 0;">Certifications</h3>
            <p>• Python for Data Science (Coursera, 2023)</p>
            <p>• Full Stack Web Development (Udemy, 2023)</p>
            <p>• Cloud Computing Fundamentals (AWS Academy, 2024)</p>
        </div>
    `;
    
    // Create modal for preview
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 10px;
        max-width: 900px;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 15px;
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: #666;
        z-index: 1;
    `;
    
    modalContent.innerHTML = resumeContent;
    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
});

// Typing effect for hero title with enhanced animation
const typeWriter = (element, text, speed = 100) => {
    let i = 0;
    element.innerHTML = '';
    
    const type = () => {
        if (i < text.length) {
            if (text.substring(i, i + 30).includes('<span class="highlight">')) {
                // Handle the highlight span
                const highlightStart = text.indexOf('<span class="highlight">', i);
                const highlightEnd = text.indexOf('</span>', highlightStart);
                
                if (highlightStart !== -1 && highlightEnd !== -1) {
                    // Add text before highlight
                    element.innerHTML += text.substring(i, highlightStart);
                    i = highlightStart;
                    
                    // Add highlight span
                    const highlightText = text.substring(highlightStart + 25, highlightEnd);
                    element.innerHTML += `<span class="highlight">${highlightText}</span>`;
                    i = highlightEnd + 7;
                } else {
                    element.innerHTML += text.charAt(i);
                    i++;
                }
            } else {
                element.innerHTML += text.charAt(i);
                i++;
            }
            setTimeout(type, speed);
        } else {
            // Add a special effect when typing completes
            element.classList.add('typing-complete');
            setTimeout(() => {
                element.classList.remove('typing-complete');
            }, 1000);
        }
    };
    
    type();
};

// Add typing complete animation
const typingStyle = document.createElement('style');
typingStyle.textContent = `
    .typing-complete .highlight {
        animation: highlightPulse 0.6s ease-out;
    }
    
    @keyframes highlightPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); filter: brightness(1.5); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(typingStyle);

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 500);
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Console welcome message
console.log('%c🚀 Welcome to Nandha\'s Portfolio!', 'color: #3b82f6; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with passion and modern web technologies', 'color: #8b5cf6; font-size: 14px;');
