document.addEventListener("DOMContentLoaded", () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Header Blur Effect on Scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Simplified placeholder)
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    menuToggle.addEventListener('click', () => {
        // Toggle mobile menu logic here (e.g., slide down a fullscreen menu)
        // For now, let's keep it simple.
        alert('Menu toggled! Implement custom slide-out if needed.');
    });

    // Initial Hero Animations
    const tl = gsap.timeline();

    tl.from(".fade-up", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2
    });

    // Mockup card floating effect
    gsap.to(".mockup-card", {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Scroll Animations for Sections
    gsap.utils.toArray('.fade-in').forEach(elem => {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
            },
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });
    });

    // Feature Cards Staggered Animation
    gsap.from(".feature-card", {
        scrollTrigger: {
            trigger: ".features-grid",
            start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out"
    });

    // Step Timeline Interactions
    const steps = document.querySelectorAll('.step-item');
    
    // Simulate active states on scroll for steps
    ScrollTrigger.create({
        trigger: ".workflow-container",
        start: "top 50%",
        end: "bottom 50%",
        onUpdate: (self) => {
            const progress = self.progress;
            let activeIndex = 0;
            
            if (progress > 0.33 && progress <= 0.66) {
                activeIndex = 1;
            } else if (progress > 0.66) {
                activeIndex = 2;
            }

            steps.forEach((step, index) => {
                if (index === activeIndex) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });
        }
    });

    // Chat bubble animations in phone mockup
    gsap.from(".chat-bubble", {
        scrollTrigger: {
            trigger: ".phone-mockup",
            start: "top 70%",
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.3,
        ease: "back.out(1.5)"
    });
    
    // Smooth Scrolling for Nav Links
    document.querySelectorAll('.nav-link[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElem = document.querySelector(targetId);
            if(targetElem) {
                window.scrollTo({
                    top: targetElem.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
