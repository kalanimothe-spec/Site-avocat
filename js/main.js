/* ========================================
   Cabinet Mothe Avocats — JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar scroll effect ---
    const navbar = document.getElementById('navbar');
    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // --- Mobile menu ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- Set minimum date for RDV form ---
    const dateInput = document.getElementById('rdv-date');
    if (dateInput) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        // Skip weekends
        while (tomorrow.getDay() === 0 || tomorrow.getDay() === 6) {
            tomorrow.setDate(tomorrow.getDate() + 1);
        }
        dateInput.min = tomorrow.toISOString().split('T')[0];
    }

    // --- Form validation & submission ---
    const rdvForm = document.getElementById('rdvForm');
    if (rdvForm) {
        rdvForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous errors
            rdvForm.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

            const formData = new FormData(rdvForm);
            let valid = true;

            // Validate required fields
            const requiredFields = ['nom', 'email', 'telephone', 'domaine', 'date', 'heure'];
            requiredFields.forEach(field => {
                const input = rdvForm.querySelector(`[name="${field}"]`);
                if (input && !formData.get(field)) {
                    input.classList.add('error');
                    valid = false;
                }
            });

            // Validate email format
            const email = formData.get('email');
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                rdvForm.querySelector('[name="email"]').classList.add('error');
                valid = false;
            }

            // Validate phone format (French)
            const phone = formData.get('telephone');
            if (phone && !/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/.test(phone)) {
                rdvForm.querySelector('[name="telephone"]').classList.add('error');
                valid = false;
            }

            // Check RGPD
            if (!formData.get('rgpd')) {
                valid = false;
            }

            if (!valid) return;

            // Simulate form submission (replace with actual API call)
            const submitBtn = rdvForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Envoi en cours...';

            setTimeout(() => {
                // Show success message
                const wrapper = rdvForm.closest('.rdv-form-wrapper');
                wrapper.innerHTML = `
                    <div class="form-success">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                        <h3>Rendez-vous confirmé !</h3>
                        <p>Merci ${formData.get('nom')}. Vous recevrez un email de confirmation à <strong>${formData.get('email')}</strong> dans les prochaines minutes.</p>
                        <p style="margin-top: 12px; font-size: 0.85rem; color: #718096;">Un rappel vous sera envoyé 24h et 1h avant votre rendez-vous.</p>
                    </div>
                `;
            }, 1500);
        });
    }

    // --- Cookie banner ---
    const cookieBanner = document.getElementById('cookieBanner');
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieReject = document.getElementById('cookieReject');

    if (!localStorage.getItem('cookies-consent')) {
        setTimeout(() => {
            cookieBanner.classList.add('active');
        }, 2000);
    }

    if (cookieAccept) {
        cookieAccept.addEventListener('click', () => {
            localStorage.setItem('cookies-consent', 'accepted');
            cookieBanner.classList.remove('active');
        });
    }

    if (cookieReject) {
        cookieReject.addEventListener('click', () => {
            localStorage.setItem('cookies-consent', 'rejected');
            cookieBanner.classList.remove('active');
        });
    }

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- Intersection Observer for scroll animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Animate cards on scroll
    document.querySelectorAll('.expertise-card, .pricing-card, .temoignage-card, .contact-card, .process-step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // --- FAQ Accordion ---
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const wasActive = item.classList.contains('active');
            // Close all others
            item.closest('.faq-list').querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
        });
    });

    // --- Resource Filter System ---
    document.querySelectorAll('.filters-bar button').forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            btn.closest('.filters-bar').querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.article-card').forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- Counter Animation ---
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent.trim();
                const match = text.match(/^(\d+)/);
                if (match) {
                    const target = parseInt(match[1]);
                    const suffix = text.replace(match[1], '');
                    let current = 0;
                    const step = Math.ceil(target / 40);
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        el.textContent = current + suffix;
                    }, 30);
                }
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.trust-bar-number').forEach(el => {
        counterObserver.observe(el);
    });

    // --- Scroll Progress Bar ---
    const progressBar = document.createElement('div');
    progressBar.classList.add('scroll-progress');
    progressBar.style.width = '0%';
    document.body.prepend(progressBar);
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        progressBar.style.width = docHeight > 0 ? (scrollTop / docHeight * 100) + '%' : '0%';
    }, { passive: true });

    // --- Phone Auto-Format ---
    document.querySelectorAll('input[type="tel"]').forEach(input => {
        input.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            if (v.startsWith('33')) v = '0' + v.slice(2);
            if (v.length > 10) v = v.slice(0, 10);
            const parts = v.match(/.{1,2}/g);
            e.target.value = parts ? parts.join(' ') : v;
        });
    });

    // --- Active Nav Highlighting ---
    const navSections = document.querySelectorAll('section[id]');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                document.querySelectorAll('.nav-links a').forEach(a => {
                    a.classList.toggle('active', a.getAttribute('href') === '#' + id);
                });
            }
        });
    }, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });

    navSections.forEach(sec => navObserver.observe(sec));

    // --- Multi-step Simulator Form ---
    const simForm = document.querySelector('.sim-wrapper');
    if (simForm) {
        const steps = simForm.querySelectorAll('.sim-step');
        const dots = simForm.querySelectorAll('.step-dot');
        let currentStep = 0;

        const showStep = (idx) => {
            steps.forEach((s, i) => {
                s.classList.toggle('active', i === idx);
            });
            dots.forEach((d, i) => {
                d.classList.remove('active', 'done');
                if (i < idx) d.classList.add('done');
                if (i === idx) d.classList.add('active');
            });
            currentStep = idx;
        };

        simForm.querySelectorAll('[data-next]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (currentStep < steps.length - 1) showStep(currentStep + 1);
            });
        });

        simForm.querySelectorAll('[data-prev]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (currentStep > 0) showStep(currentStep - 1);
            });
        });

        // Radio card selection
        simForm.querySelectorAll('.radio-card').forEach(card => {
            card.addEventListener('click', () => {
                const group = card.closest('.sim-step');
                group.querySelectorAll('.radio-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                const radio = card.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;
            });
        });
    }
});
