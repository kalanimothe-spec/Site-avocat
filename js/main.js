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
});
