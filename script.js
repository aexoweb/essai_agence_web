(() => {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.primary-nav');
    const yearEl = document.getElementById('year');
    const form = document.querySelector('.contact-form');

    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const onScroll = () => {
        if (!header) return;
        header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(isOpen));
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const revealTargets = document.querySelectorAll(
        '.hero-inner, .section-head, .service-card, .work-item, .process-steps li, .about-copy, .testimonial, .contact-intro, .contact-form'
    );
    revealTargets.forEach(el => el.classList.add('reveal'));

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    entry.target.style.transitionDelay = `${Math.min(i * 60, 240)}ms`;
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

        revealTargets.forEach(el => io.observe(el));
    } else {
        revealTargets.forEach(el => el.classList.add('is-visible'));
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = form.querySelector('#name')?.value.trim();
            const email = form.querySelector('#email')?.value.trim();
            const message = form.querySelector('#message')?.value.trim();

            if (!name || !email || !message) {
                alert('Merci de compléter les champs obligatoires.');
                return;
            }

            const btn = form.querySelector('button[type="submit"]');
            if (btn) {
                btn.disabled = true;
                const original = btn.textContent;
                btn.textContent = 'Message envoyé ✓';
                setTimeout(() => {
                    form.reset();
                    btn.disabled = false;
                    btn.textContent = original;
                }, 2400);
            }
        });
    }
})();
