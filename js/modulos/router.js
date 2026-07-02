/* ==========================================================================
   Router principal y SEO dinamico
   --------------------------------------------------------------------------
   Controla que vista se muestra segun ?pagina= y actualiza metadatos para
   que Google vea la pagina publica y no indexe la zona privada.
   ========================================================================== */

const RUTA_INICIAL = 'inicio';
const RUTAS_PERMITIDAS = new Set(['inicio', 'cotizaciones', 'facturas']);
const SECCIONES_PERMITIDAS = new Set(['productos', 'servicios', 'contacto']);
const SITIO_URL = 'https://pvcsolution.online/';

/* Configuracion base de SEO */
const SEO_BASE = {
    title: 'PVC Solutions HN | Cielos falsos, tablilla PVC, WPC en Honduras',
    description: 'PVC Solutions HN — venta de cielos falsos, tablilla PVC, WPC, cornisas, perfiles metálicos y accesorios para construcción en San Pedro Sula, Honduras. Cotiza por WhatsApp al +504 9407-8458.',
    image: `${SITIO_URL}img/brand/og-image.jpg`,
    robots: 'index, follow'
};
const SEO_POR_RUTA = {
    inicio: SEO_BASE,
    cotizaciones: {
        title: 'Cotizaciones | PVC Solutions HN',
        description: 'Acceso privado para vendedores autorizados de PVC Solutions HN.',
        image: SEO_BASE.image,
        robots: 'noindex, nofollow'
    },
    facturas: {
        title: 'Facturas | PVC Solutions HN',
        description: 'Acceso privado para gestion de facturas de PVC Solutions HN.',
        image: SEO_BASE.image,
        robots: 'noindex, nofollow'
    }
};

/* Lectura y validacion de rutas */
function normalizarRuta(valor, permitidos, fallback = '') {
    const ruta = String(valor || '').trim().toLowerCase();
    return permitidos.has(ruta) ? ruta : fallback;
}

function leerRutaActual() {
    const params = new URLSearchParams(window.location.search);
    const pagina = params.get('pagina') || (params.has('cotizaciones') ? 'cotizaciones' : '');
    return {
        pagina: normalizarRuta(pagina, RUTAS_PERMITIDAS, RUTA_INICIAL),
        seccion: normalizarRuta(params.get('seccion'), SECCIONES_PERMITIDAS)
    };
}

/* Actualizacion de title, canonical y etiquetas sociales */
function setMetaContent(id, value) {
    const element = document.getElementById(id);
    if (element) element.setAttribute('content', value);
}

function actualizarSeo(pagina, seccion) {
    const seo = SEO_POR_RUTA[pagina] || SEO_BASE;
    const url = pagina === RUTA_INICIAL && seccion
        ? `${SITIO_URL}?pagina=inicio&seccion=${encodeURIComponent(seccion)}`
        : pagina === RUTA_INICIAL
            ? SITIO_URL
            : `${SITIO_URL}?pagina=${encodeURIComponent(pagina)}`;
    const title = seccion
        ? `${seccion.charAt(0).toUpperCase()}${seccion.slice(1)} | PVC Solutions HN`
        : seo.title;
    const canonical = (pagina === 'cotizaciones' || pagina === 'facturas') ? SITIO_URL : url;

    document.title = title;
    const titleElement = document.getElementById('seo-title');
    if (titleElement) titleElement.textContent = title;

    setMetaContent('seo-description', seo.description);
    setMetaContent('seo-robots', seo.robots);
    setMetaContent('seo-og-title', title);
    setMetaContent('seo-og-description', seo.description);
    setMetaContent('seo-og-url', url);
    setMetaContent('seo-og-image', seo.image);
    setMetaContent('seo-twitter-title', title);
    setMetaContent('seo-twitter-description', seo.description);
    setMetaContent('seo-twitter-image', seo.image);

    const canonicalElement = document.getElementById('seo-canonical');
    if (canonicalElement) canonicalElement.setAttribute('href', canonical);
}

/* Carga condicional de scripts */
function cargarScript(url) {
    return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${url}"]`);
        if (existing && existing.dataset.loaded) { resolve(); return; }
        const script = document.createElement('script');
        script.src = url;
        script.onload = () => { script.dataset.loaded = '1'; resolve(); };
        script.onerror = () => reject(new Error(`No se pudo cargar: ${url}`));
        document.body.appendChild(script);
    });
}

/* Carga de vistas */
async function cargarVista() {
    const contenedor = document.getElementById('app-content');
    const { pagina, seccion } = leerRutaActual();
    document.documentElement.dataset.pagina = pagina;
    actualizarSeo(pagina, seccion);

    if (pagina === 'cotizaciones' || pagina === 'facturas') {
        if (pagina === 'cotizaciones' && !window.vistas?.cotizaciones) {
            await cargarScript(`js/vistas/cotizaciones.js?v=${Date.now()}`);
        } else if (pagina === 'facturas' && !window.vistas?.facturas) {
            await cargarScript(`js/vistas/facturas.js?v=${Date.now()}`);
        }
        if (!document.getElementById('admin-css-link')) {
            const link = document.createElement('link');
            link.id = 'admin-css-link';
            link.rel = 'stylesheet';
            link.href = `css/style.css?v=${Date.now()}`;
            document.head.appendChild(link);
            
            const linkShell = document.createElement('link');
            linkShell.id = 'admin-shell-css-link';
            linkShell.rel = 'stylesheet';
            linkShell.href = `css/admin-shell.css?v=${Date.now()}`;
            document.head.appendChild(linkShell);
        }
    }

    if (Object.prototype.hasOwnProperty.call(window.vistas, pagina)) {
        contenedor.innerHTML = window.vistas[pagina];
    } else {
        contenedor.innerHTML = '<div class="container section text-center"><h1>Página no encontrada</h1><p>Revisa el enlace o <a href="?pagina=inicio">vuelve al inicio</a>.</p></div>';
    }

    const privateMenu = document.getElementById('private-tab-menu');
    if (privateMenu) {
        privateMenu.classList.toggle('private-tab-menu--hidden', pagina !== 'cotizaciones');
    }

    setTimeout(() => {
        if (seccion) {
            const elemento = document.getElementById(seccion);
            if (elemento) {
                window.scrollTo({
                    top: elemento.getBoundingClientRect().top + window.scrollY - 80,
                    behavior: 'smooth'
                });
            }
        } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
        }
        reinicializarJavascript();
    }, 100);
}

/* Reinicia los modulos que dependen del HTML recien inyectado */
function reinicializarJavascript() {
    inicializarAnimacionesInicio();
    inicializarContadoresHero();
    inicializarFormularioContacto();
    inicializarModalProductos();
    if (typeof initCotizador === 'function' && document.documentElement.dataset.pagina === 'cotizaciones') {
        initCotizador();
    }
    if (typeof initFacturas === 'function' && document.documentElement.dataset.pagina === 'facturas') {
        initFacturas();
    }
}

/* Private nav menu toggle (inside the public nav) */
function inicializarMenuPrivado() {
    const privateToggle = document.getElementById('private-tab-toggle');
    const privateDropdown = document.getElementById('private-tab-dropdown');

    if (privateToggle && privateDropdown) {
        privateToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            privateDropdown.hidden = !privateDropdown.hidden;
        });
        document.addEventListener('click', (e) => {
            if (!privateToggle.contains(e.target) && !privateDropdown.contains(e.target)) {
                privateDropdown.hidden = true;
            }
        });
        privateDropdown.querySelectorAll('.private-tab-option').forEach(btn => {
            btn.addEventListener('click', () => {
                privateDropdown.hidden = true;
                privateDropdown.querySelectorAll('.private-tab-option').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const section = btn.dataset.section;
                const doc = document.getElementById('quote-document');
                const bot = document.querySelector('.quote-bot');
                const addLine = document.getElementById('quote-add-line');
                const factura = document.getElementById('factura-shell');
                if (section === 'cotizacion') {
                    if (doc) doc.hidden = false;
                    if (bot) bot.hidden = false;
                    if (addLine) addLine.hidden = false;
                    if (factura) factura.hidden = true;
                } else {
                    if (doc) doc.hidden = true;
                    if (bot) bot.hidden = true;
                    if (addLine) addLine.hidden = true;
                    if (factura) factura.hidden = false;
                    if (window._cargarFacturas) window._cargarFacturas();
                }
            });
        });
    }
}

/* User session avatar dropdown toggle */
function inicializarUserSessionBadge() {
    const avatarBtn = document.getElementById('user-avatar-btn');
    const dropdown = document.getElementById('user-session-dropdown');
    if (!avatarBtn || !dropdown) return;

    avatarBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !dropdown.hidden;
        dropdown.hidden = isOpen;
        avatarBtn.setAttribute('aria-expanded', !isOpen);
    });

    document.addEventListener('click', (e) => {
        if (!avatarBtn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.hidden = true;
            avatarBtn.setAttribute('aria-expanded', 'false');
        }
    });
}

document.addEventListener('DOMContentLoaded', inicializarMenuPrivado);
document.addEventListener('DOMContentLoaded', inicializarUserSessionBadge);


/* Arranque de la aplicacion */
window.addEventListener('DOMContentLoaded', () => {
    inicializarUI();
    cargarVista();
});

window.addEventListener('popstate', cargarVista);

/* Navegacion interna sin recargar toda la pagina */
document.addEventListener('click', e => {
    const enlace = e.target.closest('a[href^="?pagina="]');
    if (!enlace) return;

    e.preventDefault();
    const href = enlace.getAttribute('href');
    try {
        window.history.pushState({}, '', href);
    } catch (error) {
        window.location.href = href;
        return;
    }
    cargarVista();
});

