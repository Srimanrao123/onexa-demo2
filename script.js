document.addEventListener('DOMContentLoaded', () => {
    
    // Intersection Observer for fade-in animations on scroll
    const fadeElements = document.querySelectorAll('.editorial-headline:not(.story-reveal), .chapter-card, .world-card, .dispatch');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => observer.observe(el));

    // Story Reveal Intersection Observer
    const storyElements = document.querySelectorAll('.story-reveal');
    const storyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once revealed
                // storyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

    storyElements.forEach(el => storyObserver.observe(el));

    // Hero Slider Age Progression
    const slides = document.querySelectorAll('.hero-slide');
    if(slides.length > 0) {
        let currentSlide = 0;
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 8000); // 8 seconds per slide to give a slow, cinematic feel
    }


    // Persona Interaction
    const tiles = document.querySelectorAll('.persona-tile');
    const storyContainer = document.getElementById('persona-story');
    const psTitle = document.querySelector('.ps-title');
    const psBody = document.querySelector('.ps-body');
    const psSection = document.querySelector('.persona-section');

    const stories = {
        'student': {
            title: 'THE STUDENT',
            body: `"You're 16. The exam is in 14 months. Everyone in your class seems to know exactly what they're doing. You don't. Not fully.<br><br>
                   You need a mentor who notices when you're stuck before you do. You need mock tests that feel real. You need someone who cares about your rank — almost as much as you do.<br><br>
                   That's what OneXa's Academic + Exam coaching is built for."`
        },
        'graduate': {
            title: 'THE GRADUATE',
            body: `"You have the degree. But the job portals are silent. The gap between what college taught and what companies want feels like an ocean.<br><br>
                   You don't need another generic certificate. You need a portfolio that screams 'hire me'.<br><br>
                   Welcome to OneXa Design & Upskilling."`
        },
        'professional': {
            title: 'THE PROFESSIONAL',
            body: `"You're good at your job. Really good. But the promotion went to the person who talks better in meetings. <br><br>
                   It's time to learn the invisible skills: Leadership, communication, and executive presence.<br><br>
                   OneXa Business Solutions is how you break the ceiling."`
        },
        'parent': {
            title: 'THE PARENT',
            body: `"Between their school, their tuitions, and your own life, you're exhausted. You want the best for them, but finding it is a full-time job.<br><br>
                   What if one platform handled their math, their guitar lessons, and your own management course?<br><br>
                   OneXa is built for the family. You can breathe now."`
        },
        'explorer': {
            title: 'THE EXPLORER',
            body: `"You've built the career. You've raised the family. Now, finally, it's your time. <br><br>
                   You remember that guitar you bought 10 years ago? Or the French classes you always wanted to take?<br><br>
                   The world says learning stops at 25. OneXa says it's just getting started."`
        },
        'builder': {
            title: 'THE BUILDER',
            body: `"You are building a business, a team, or a legacy. The stakes are higher now. <br><br>
                   You need rapid upskilling for yourself and your team without halting the engine.<br><br>
                   OneXa's custom programs and B2B training give you the momentum you need."`
        }
    };

    tiles.forEach(tile => {
        tile.addEventListener('click', () => {
            // Remove active from all
            tiles.forEach(t => t.classList.remove('active'));
            // Add active to clicked
            tile.classList.add('active');
            
            const id = tile.getAttribute('data-id');
            const data = stories[id];
            
            // Background change for dramatic effect
            psSection.style.backgroundColor = '#1A0A0A'; // faint red tint
            setTimeout(() => { psSection.style.backgroundColor = '#050505'; }, 800);
            
            // Remove animation class to restart it
            storyContainer.classList.remove('active');
            
            // Small delay to allow reflow and restart animation
            setTimeout(() => {
                psTitle.innerHTML = data.title;
                psBody.innerHTML = data.body;
                storyContainer.classList.add('active');
                
                // Scroll to story if needed
                storyContainer.scrollIntoView({behavior: "smooth", block: "nearest"});
            }, 50);
        });
    });
});
