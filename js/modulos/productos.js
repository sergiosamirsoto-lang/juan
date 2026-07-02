function inicializarModalProductos() {
    const modal = document.getElementById('product-modal');
    const modalClose = document.getElementById('modal-close');
    let lastFocused = null;

    if (!modal) return;

    function obtenerFocusables() {
        return [...modal.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])')]
            .filter(el => el.offsetParent !== null);
    }

    function abrirModal(card) {
        lastFocused = document.activeElement;

        document.getElementById('modal-img').src = card.dataset.img || '';
        document.getElementById('modal-img').alt = card.dataset.title || '';
        document.getElementById('modal-badge').textContent = card.dataset.badge || '';
        document.getElementById('modal-category').textContent = card.dataset.category || '';
        document.getElementById('modal-title').textContent = card.dataset.title || '';
        document.getElementById('modal-desc').textContent = card.dataset.desc || '';

        const featuresList = document.getElementById('modal-features');
        featuresList.innerHTML = '';
        const features = (card.dataset.features || '').split('|').filter(Boolean);
        features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature.trim();
            featuresList.appendChild(li);
        });

        const waText = card.dataset.wa || 'Hola,%20quiero%20información';
        document.getElementById('modal-cta').href = `https://wa.me/50494078458?text=${waText}`;

        modal.hidden = false;
        document.body.style.overflow = 'hidden';

        const focusables = obtenerFocusables();
        if (focusables.length) focusables[0].focus();
    }

    function cerrarModal() {
        modal.hidden = true;
        document.body.style.overflow = '';
        if (lastFocused) lastFocused.focus();
    }

    document.querySelectorAll('[data-modal]').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('button, a')) return;
            abrirModal(card);
        });

        card.querySelector('.open-modal-btn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            abrirModal(card);
        });
    });

    modalClose?.addEventListener('click', cerrarModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) cerrarModal();
    });

    modal.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            cerrarModal();
            return;
        }

        if (e.key === 'Tab') {
            const focusables = obtenerFocusables();
            if (!focusables.length) return;

            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });
}
