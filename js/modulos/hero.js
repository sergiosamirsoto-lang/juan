function inicializarAnimacionesInicio() {
    const revealEls = document.querySelectorAll('.product-card, .feature-item, .stat-item, .hero-card-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    revealEls.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

function inicializarContadoresHero() {
    const stats = document.querySelectorAll('.stat-number[data-target]');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-target'), 10);
                const suffix = entry.target.getAttribute('data-suffix') || '';
                if (Number.isNaN(target)) return;

                let count = 0;
                let lastTime = performance.now();
                const duration = 2000;
                const updateCount = (now) => {
                    const elapsed = now - lastTime;
                    lastTime = now;
                    const increment = (target / duration) * elapsed;
                    count = Math.min(count + increment, target);
                    entry.target.textContent = `${Math.ceil(count)}${suffix}`;
                    if (count < target) {
                        requestAnimationFrame(updateCount);
                    } else {
                        entry.target.textContent = `${target}${suffix}`;
                        entry.target.classList.add('counted');
                    }
                };
                requestAnimationFrame(updateCount);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));
}
