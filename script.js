// UOG Sialkot Campus — Premium Interaction Script v4.0

document.addEventListener('DOMContentLoaded', () => {

    /* =============================================
       1. SMOOTH SCROLLING
    ============================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
                // Close mobile menu on link click
                navLinks.classList.remove('open');
                hamburger.classList.remove('active');
                navOverlay.classList.remove('active');
            }
        });
    });


    /* =============================================
       2. NAVIGATION — SHRINK ON SCROLL
    ============================================= */
    const nav = document.getElementById('mainNav');
    const backTop = document.getElementById('backTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            nav.style.height = '64px';
            nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.1)';
        } else {
            nav.style.height = '80px';
            nav.style.boxShadow = 'none';
        }
        // Back to top button
        if (backTop) {
            backTop.classList.toggle('show', window.scrollY > 400);
        }
    });

    // Back to Top click
    if (backTop) {
        backTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    /* =============================================
       3. HAMBURGER MENU (MOBILE NAV)
    ============================================= */
    const hamburger   = document.getElementById('hamburger');
    const navLinks    = document.getElementById('navLinks');
    const navOverlay  = document.getElementById('navOverlay');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        navOverlay.classList.toggle('active');
    });

    navOverlay.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        navOverlay.classList.remove('active');
    });


    /* =============================================
       4. SCROLL REVEAL ANIMATION
    ============================================= */
    const revealEls = document.querySelectorAll(
        '.prog-card, .fac-card, .life-card, .event-item, .testi-card, ' +
        '.stat-box, .hero-left, .hero-right, .section-header, ' +
        '.ct-card, .contact-form, .adm-step, .adm-info-card, .about-content, .about-images'
    );

    revealEls.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const siblings = Array.from(entry.target.parentElement.children);
                const index    = siblings.indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 70);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));


    /* =============================================
       5. ANIMATED STATS COUNTER
    ============================================= */
    const statBoxes = document.querySelectorAll('.stat-box[data-target]');

    const animateCounter = (numEl, target, suffix) => {
        let current  = 0;
        const step   = Math.ceil(target / 80);
        const timer  = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            numEl.textContent = current.toLocaleString() + suffix;
        }, 20);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const box    = entry.target;
                const target = parseInt(box.getAttribute('data-target'));
                const suffix = box.getAttribute('data-suffix') || '';
                const numEl  = box.querySelector('.stat-num');
                if (numEl && !box.dataset.animated) {
                    box.dataset.animated = 'true';
                    animateCounter(numEl, target, suffix);
                }
                statsObserver.unobserve(box);
            }
        });
    }, { threshold: 0.4 });

    statBoxes.forEach(box => statsObserver.observe(box));


    /* =============================================
       6. ACTIVE NAV LINK ON SCROLL
    ============================================= */
    const sections   = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navAnchors.forEach(a => a.style.color = '');
                const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
                if (active) active.style.color = 'var(--primary)';
            }
        });
    }, { threshold: 0.35 });

    sections.forEach(s => sectionObserver.observe(s));


    /* =============================================
       7. CONTACT FORM SUBMISSION
    ============================================= */
    const contactForm = document.getElementById('contactForm');
    const formMsg     = document.getElementById('formMsg');

    if (contactForm && formMsg) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            btn.textContent  = 'Sending...';
            btn.disabled     = true;
            btn.style.opacity = '0.7';

            setTimeout(() => {
                formMsg.style.display = 'block';
                formMsg.textContent = '✅ Thank you! Your message has been received. We will contact you within 24 hours.';
                contactForm.reset();
                btn.textContent  = 'Send Message';
                btn.disabled     = false;
                btn.style.opacity = '1';

                setTimeout(() => { formMsg.style.display = 'none'; }, 6000);
            }, 1500);
        });
    }


    /* =============================================
       8. NEWSLETTER SUBSCRIPTION
    ============================================= */
    window.doSubscribe = function () {
        const input = document.getElementById('nlEmail');
        const msg   = document.getElementById('nlMsg');
        if (!input) return;
        const email = input.value.trim();

        if (!email || !email.includes('@')) {
            input.style.borderColor = '#ef4444';
            input.placeholder = '⚠️ Enter a valid email!';
            setTimeout(() => {
                input.style.borderColor = '';
                input.placeholder = 'Enter your email';
            }, 3000);
            return;
        }

        input.value = '';
        msg.style.display = 'block';
        setTimeout(() => { msg.style.display = 'none'; }, 5000);
    };


    /* =============================================
       9. EVENTS — CLICK TO HIGHLIGHT
    ============================================= */
    document.querySelectorAll('.event-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.event-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });


    /* =============================================
       10. FACILITY CARDS — SUBTLE TILT
    ============================================= */
    document.querySelectorAll('.fac-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect   = card.getBoundingClientRect();
            const x      = e.clientX - rect.left;
            const y      = e.clientY - rect.top;
            const cx     = rect.width  / 2;
            const cy     = rect.height / 2;
            const rx     = ((y - cy) / cy) * -3;
            const ry     = ((x - cx) / cx) * 3;
            card.style.transform = `translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });


    /* =============================================
       11. HERO — SUBTLE PARALLAX ON MOUSE
    ============================================= */
    const heroSection = document.querySelector('.hero');
    const heroImg     = document.querySelector('.hero-img-frame img');

    if (heroSection && heroImg) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth  - 0.5) * 12;
            const y = (e.clientY / window.innerHeight - 0.5) * 12;
            heroImg.style.transform = `translate(${x}px, ${y}px) scale(1.02)`;
        });
        heroSection.addEventListener('mouseleave', () => {
            heroImg.style.transform = '';
        });
    }


    /* =============================================
       12. PROGRAM CARDS — DIM SIBLINGS ON HOVER
    ============================================= */
    document.querySelectorAll('.prog-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            document.querySelectorAll('.prog-card').forEach(c => {
                if (c !== this) c.style.opacity = '0.55';
            });
        });
        card.addEventListener('mouseleave', () => {
            document.querySelectorAll('.prog-card').forEach(c => c.style.opacity = '1');
        });
    });


    /* =============================================
       13. BACK TO TOP — LOGO CLICK
    ============================================= */
    const brand = document.querySelector('.nav-brand');
    if (brand) {
        brand.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    console.log('✅ UOG Sialkot — Campus v4.0 Loaded Successfully!');
});
