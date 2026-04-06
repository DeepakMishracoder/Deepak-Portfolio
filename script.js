document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Preloader
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hide');
            triggerStaggers();
        }, 800);
    } else {
        triggerStaggers();
    }

    // Trigger hero animations
    function triggerStaggers() {
        const staggers = document.querySelectorAll('.stagger-up');
        staggers.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('active');
            }, index * 100);
        });
    }

    // 2. Scroll Animation Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-scale, .reveal-slide');
    revealElements.forEach(el => observer.observe(el));
});