/* ==========================================================================
   Vista: Cotizaciones
   --------------------------------------------------------------------------
   Herramienta privada para vendedores. La seguridad de acceso se valida con
   Supabase Auth; la pagina se mantiene noindex desde el router.
   ========================================================================== */

/* Catalogo usado por el cotizador */
const productosCotizacion = [
    { codigo: 'N-001', grupo: 'Tablilla PVC', producto: 'Tablilla PVC Groove Cafe Machimbre 25x5.95', precio: 195 },
    { codigo: 'N-002', grupo: 'Tablilla PVC', producto: 'Tablilla PVC Groove Roja 25x5.95', precio: 205 },
    { codigo: 'N-003', grupo: 'Tablilla PVC', producto: 'Tablilla PVC Madera Lisa Roja o Caoba 25x5.95', precio: 158 },
    { codigo: 'N-014', grupo: 'Tablilla PVC', producto: 'Tablilla PVC Madera Cafe Claro Machimbre 20x5.95', precio: 140 },
    { codigo: 'N-015', grupo: 'Tablilla PVC', producto: 'Tablilla PVC Blanco Madera 25x5.95', precio: 170 },
    { codigo: 'N-016', grupo: 'Tablilla PVC', producto: 'Tablilla PVC Blanco Brillante 25x5.95', precio: 170 },
    { codigo: 'N-036', grupo: 'Tablilla PVC', producto: 'Tablilla PVC Madera Blanco Machimbre', precio: 170 },
    { codigo: 'N-041', grupo: 'Tablilla PVC', producto: 'Tablilla PVC Madera Cedro Liso', precio: 170 },

    { codigo: 'N-004', grupo: 'Cornisas y remates PVC', producto: 'Cornisa Blanco Mate', precio: 130 },
    { codigo: 'N-005', grupo: 'Cornisas y remates PVC', producto: 'Cornisa Madera Roja', precio: 130 },
    { codigo: 'N-006', grupo: 'Cornisas y remates PVC', producto: 'Cornisa Madera Groove Machimbre', precio: 130 },
    { codigo: 'N-007', grupo: 'Cornisas y remates PVC', producto: 'Angulo interior Blanco PVC 6M', precio: 130 },
    { codigo: 'N-018', grupo: 'Cornisas y remates PVC', producto: 'Perfil en J Cafe', precio: 130 },
    { codigo: 'N-022', grupo: 'Cornisas y remates PVC', producto: 'Esquinero exterior blanco 6M', precio: 130 },
    { codigo: 'N-045', grupo: 'Cornisas y remates PVC', producto: 'Esquinero exterior Nogal 4M', precio: 130 },
    { codigo: 'N-024', grupo: 'Cornisas y remates PVC', producto: 'Union H Blanco', precio: 130 },
    { codigo: 'N-044', grupo: 'Cornisas y remates PVC', producto: 'Union H Caoba', precio: 130 },
    { codigo: 'N-025', grupo: 'Cornisas y remates PVC', producto: 'Perfil J Blanco', precio: 130 },
    { codigo: 'N-040', grupo: 'Cornisas y remates PVC', producto: 'Esquinero WPC', precio: 95 },
   
    { codigo: 'N-017', grupo: 'Laminas y revestimientos', producto: 'Lamina Marmol 4x8', precio: 850 },
    { codigo: 'N-026', grupo: 'Laminas y revestimientos', producto: 'WPC', precio: 200},
    { codigo: 'N-034', grupo: 'Laminas y revestimientos', producto: 'Lamina de durok 4x8', precio: 950 },

    { codigo: 'N-037', grupo: 'Pisos PVC', producto: 'PVC Piso de Vinil de pegamento', precio: 25 },
    { codigo: 'N-038', grupo: 'Pisos PVC', producto: 'PVC Piso SPC Sistema Clip', precio: 108.3 },

    { codigo: 'N-008', grupo: 'Perfileria metalica', producto: 'Furring 7/8 x 12 Calibre .30', precio: 49 },
    { codigo: 'N-009', grupo: 'Perfileria metalica', producto: 'Angulo para tabla yeso 1 1/2 x 12', precio: 21 },
    { codigo: 'N-010', grupo: 'Perfileria metalica', producto: 'Canal de carga para tabla yeso 1 1/2 x 12', precio: 65 },
    { codigo: 'N-023', grupo: 'Perfileria metalica', producto: 'Paral 1/2', precio: 45 },
    { codigo: 'N-027', grupo: 'Perfileria metalica', producto: 'Tubos 2x1', precio: 450 },
    { codigo: 'N-028', grupo: 'Perfileria metalica', producto: 'Solera 4P', precio: 75 },
    { codigo: 'N-035', grupo: 'Perfileria metalica', producto: 'Canaleta de 4', precio: 490 },
    { codigo: 'N-040', grupo: 'Perfileria metalica', producto: 'Poste de 1/2 para tabla yeso', precio: 60 },

    { codigo: 'N-011', grupo: 'Tornillos y fijaciones', producto: 'Tornillo Tapicero punta fina', precio: 0.3 },
    { codigo: 'N-012', grupo: 'Tornillos y fijaciones', producto: 'Tornillo Frijolito punta broca #7', precio: 0.3 },
    { codigo: 'N-013', grupo: 'Tornillos y fijaciones', producto: 'Tornillo Frijolito punta fina #7', precio: 0.3 },
    { codigo: 'N-019', grupo: 'Tornillos y fijaciones', producto: 'Clavos', precio: 0.5 },
    { codigo: 'N-020', grupo: 'Tornillos y fijaciones', producto: 'Libra de Alambre Galvanizado', precio: 35 },
    { codigo: 'N-031', grupo: 'Tornillos y fijaciones', producto: 'Tornillo de Zinc', precio: 1 },
    { codigo: 'N-039', grupo: 'Tornillos y fijaciones', producto: 'Clips para tablilla PVC', precio: 3 },

    { codigo: 'N-021', grupo: 'Selladores y pegamentos', producto: 'Sicaflex', precio: 220 },
    { codigo: 'N-029', grupo: 'Selladores y pegamentos', producto: 'Pegamento', precio: 150 },
    { codigo: 'N-030', grupo: 'Selladores y pegamentos', producto: 'Silicon Blanco', precio: 100 },

    { codigo: 'N-032', grupo: 'Servicios', producto: 'Mano de obra', precio: 1 },
    { codigo: 'N-033', grupo: 'Servicios', producto: 'Flete', precio: 1 }
];

/* Sinonimos: regex sobre query normalizada (minusculas, sin acentos, sin /) -> codigo */
const productoSinonimos = [
    { terminos: /^(cornisa|conisa|corniza|cornisa\s+pvc)\s+(roja|rojo|madera\s+roja)$/, codigo: 'N-005' },
    { terminos: /^(cornisa|conisa|corniza|cornisa\s+pvc)\s+(blanca|blanco|mate|blanco\s+mate)$/, codigo: 'N-004' },
    { terminos: /^(cornisa|conisa|corniza|cornisa\s+pvc)\s+(groove|gruve|grouve|machimbre|madera\s+groove)$/, codigo: 'N-006' },
    { terminos: /^(tab(l|ll)?a?|tablilla|pvc)\s+(roja|rojo|caoba|madera\s+roja|madera\s+caoba|lisa\s+roja|lisa\s+caoba)$/, codigo: 'N-003' },
    { terminos: /^(tab(l|ll)?a?|tablilla|pvc)\s+(groove|gruve|grouve)\s+(roja|rojo)$/, codigo: 'N-002' },
    { terminos: /^(tab(l|ll)?a?|tablilla|pvc)\s+(groove|gruve|grouve)\s+(cafe|café)$/, codigo: 'N-001' },
    { terminos: /^(tab(l|ll)?a?|tablilla|pvc)\s+(blanca|blanco|brillante)$/, codigo: 'N-016' },
    { terminos: /^(tab(l|ll)?a?|tablilla|pvc)\s+(blanca|blanco)\s+(madera|mate)$/, codigo: 'N-015' },
    { terminos: /^(lamina|marmol|uv|lamina\s+uv|lamina\s+pvc|lamina\s+marmol)(\s+\d+\s*x\s*\d+)?$/, codigo: 'N-017' },
    { terminos: /^(durok|duroc|lamina\s+durok|lamina\s+duroc)(\s+\d+\s*x\s*\d+)?$/, codigo: 'N-034' },
    { terminos: /^(piso|piso\s+vinil|vinil|vinilico|piso\s+pvc|vinil\s+pvc)(\s+pegamento)?$/, codigo: 'N-037' },
    { terminos: /^(spc|piso\s+spc|sistema\s+clip|piso\s+clip|piso\s+spc\s+sistema\s+clip)$/, codigo: 'N-038' },
    { terminos: /^(canal|canal\s+carga|carga)(\s+1\s+1\s*2)?$/, codigo: 'N-010' },
    { terminos: /^(tubo|tubos|tubo\s+metalico)(\s+2\s*x\s*1)?$/, codigo: 'N-027' },
    { terminos: /^(canaleta|canaletas)(\s+de\s+4)?$/, codigo: 'N-035' },
    { terminos: /^(j|jota|perfil\s+j|j\s+blanco|perfil\s+j\s+blanco)$/, codigo: 'N-025' },
    { terminos: /^(j\s+cafe|perfil\s+j\s+cafe|jota\s+cafe)$/, codigo: 'N-018' },
    { terminos: /^(union|union\s+h|h|union\s+h\s+blanco)$/, codigo: 'N-024' },
    { terminos: /^(paral|parales)(\s+1\s+2)?$/, codigo: 'N-023' },
    { terminos: /^(solera|soleras)(\s+4p)?$/, codigo: 'N-028' },
    { terminos: /^(angulo|angulo\s+tabla\s+yeso|angulos)(\s+1\s+1\s*2)?$/, codigo: 'N-009' },
    { terminos: /^(furring|furing|canal\s+furring)(\s+7\s+8)?$/, codigo: 'N-008' },
    { terminos: /^(clavo|clavos|libra\s+clavos|clavos\s+libra)$/, codigo: 'N-019' },
    { terminos: /^(broca|broca\s+#7|frijolito\s+broca|brocas|broca\s+7)(\s+(punta|#))?$/, codigo: 'N-012' },
    { terminos: /^(fino|punta\s+fina|tornillo\s+fino|frijolito\s+fino|frijolito|frijolitos|tornillos\s+frijolito|tornillo\s+frijolito\s+punta\s+fina)$/, codigo: 'N-013' },
    { terminos: /^(zinc|tornillo\s+zinc|tornillos\s+zinc)$/, codigo: 'N-031' },
    { terminos: /^(silicon|silicona|tubo\s+silicon|silicon\s+blanco)$/, codigo: 'N-030' },
    { terminos: /^(cinta|cinta\s+papel|rollo\s+cinta|sicaflex|cinta\s+sicaflex)$/, codigo: 'N-021' },
    { terminos: /^(masilla|cubeta|masilla\s+cubeta|pegamento)$/, codigo: 'N-029' },
    { terminos: /^(esquinero|esquinero\s+blanco|esquinero\s+exterior)$/, codigo: 'N-022' },
    { terminos: /^(alambre|alambre\s+galvanizado|libra\s+alambre)$/, codigo: 'N-020' },
    { terminos: /^(clip|clips|clip\s+tablilla|clips\s+tablilla)$/, codigo: 'N-039' },
    { terminos: /^(poste|poste\s+tabla\s+yeso|poste\s+1\s+2)$/, codigo: 'N-040' },
    { terminos: /^(wpc|lamina\s+wpc|revestimiento\s+wpc)$/, codigo: 'N-026' },
    { terminos: /^(mano\s+obra|instalacion)$/, codigo: 'N-032' },
    { terminos: /^(flete|transporte|envio)$/, codigo: 'N-033' }
];

const vendedoresCotizacion = [
    'Sergio Samir',
    'Iveth Madrid',
    'Jose Antonio',
    'Sergio Vladimir',
    'Lidia Amanda'
];

/* Conexion publica de Supabase: no usar service_role aqui */
const supabaseCotizacionesConfig = {
    url: 'https://riepcldqgjtbcronbrcu.supabase.co',
    publishableKey: 'sb_publishable_Amt43kBWaNI-H6mVgoG93Q_Ua6frMKm'
};

const SUPABASE_REQUEST_TIMEOUT_MS = 30000;
const GEMINI_PRODUCT_TIMEOUT_MS = 7000;
const IMAGE_MAX_DIMENSION = 1600;
const IMAGE_QUALITY = 0.92;
const IMAGE_CONTRAST_FACTOR = 1.15;
const IMAGE_CONTRAST_MIDPOINT = 128;
const NOISE_RATIO_THRESHOLD = 0.18;
const MATCH_SCORE_MULTIPLIER = 1.2;
/* Gemini se llama via Edge Function; no usar API key directa en cliente */

/* Correos autorizados y vendedor asignado */
const vendedoresPorEmailCotizacion = {
    'sergiosamir@pvcsolutionshn.com': 'Sergio Samir',
    'ivethmadrid@pvcsolutionshn.com': 'Iveth Madrid',
    'joseantonio@pvcsolutionshn.com': 'Jose Antonio',
    'sergiovladimir@pvcsolutionshn.com': 'Sergio Vladimir',
    'lidiaamanda@pvcsolutionshn.com': 'Lidia Amanda'
};

/* Utilidades para crear HTML controlado */
function escaparHtmlCotizacion(valor) {
    return String(valor)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function opcionesProductosCotizacion() {
    const grupos = productosCotizacion.reduce((acc, item) => {
        const grupo = item.grupo || 'Otros';
        if (!acc.has(grupo)) acc.set(grupo, []);
        acc.get(grupo).push(item);
        return acc;
    }, new Map());

    return Array.from(grupos.entries())
        .map(([grupo, items]) => {
            const opciones = items.map(item => {
                const codigo = escaparHtmlCotizacion(item.codigo);
                const producto = escaparHtmlCotizacion(item.producto);
                return `<option value="${codigo}">${codigo} - ${producto}</option>`;
            }).join('');

            return `<optgroup label="${escaparHtmlCotizacion(grupo)}">${opciones}</optgroup>`;
        })
        .join('');
}

function opcionesProductosPlanosCotizacion() {
    return productosCotizacion
        .map(item => {
            const codigo = escaparHtmlCotizacion(item.codigo);
            const producto = escaparHtmlCotizacion(item.producto);
            return `<option value="${codigo}">${codigo} - ${producto}</option>`;
        })
        .join('');
}

function opcionesVendedoresCotizacion() {
    return vendedoresCotizacion
        .map(nombre => {
            const vendedor = escaparHtmlCotizacion(nombre);
            return `<option value="${vendedor}">${vendedor}</option>`;
        })
        .join('');
}

window.vistas = window.vistas || {};

/* Plantilla HTML de la vista */
window.vistas.cotizaciones = `
    <section class="admin-login-section quote-login-shell" id="admin-login-section">
        <form class="quote-login-card" id="admin-login-form" autocomplete="off">
            <span class="section-eyebrow">Acceso de vendedores</span>
            <h2 class="section-title">Iniciar sesion</h2>
            <p class="section-subtitle">Esta seccion es unicamente para vendedores autorizados.</p>
            <label><span>Correo</span><input type="email" id="admin-login-email" autocomplete="username" placeholder="vendedor@pvcsolutionshn.com" required></label>
            <label><span>Contrasena</span><input type="password" id="admin-login-password" autocomplete="current-password" required></label>
            <p class="quote-login-error" id="admin-login-error" role="alert"></p>
            <button class="button" type="submit">Entrar al sistema</button>
        </form>
    </section>

    <section class="admin-app-section" id="admin-app-section" hidden>
        <div class="admin-nav-bar">
            <div class="container admin-nav-inner">
                <span class="admin-nav-brand">PVC SOLUTIONS</span>
                <nav class="admin-tab-nav" style="display:flex; align-items:center; gap: 1rem;">
                    <a href="?pagina=facturas" class="admin-tab-btn" style="text-decoration:none; display:flex; align-items:center; gap:0.5rem;" title="Ir a Facturas">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
                        Facturas
                    </a>
                    <button class="admin-tab-btn active">Cotizaciones</button>
                </nav>
                <div class="admin-nav-right">
                    <span class="admin-session-info" id="admin-session-info"></span>
                    <button class="button button-sm" id="admin-logout-btn">Cerrar sesion</button>
                </div>
            </div>
        </div>

        <div class="admin-tab-panel active" id="admin-panel-cotizaciones">
            <section class="quote-page">
                <div class="container section quote-shell" id="quote-private-shell">
<div class="quote-toolbar no-print">
                <div>
                    <span class="section-eyebrow">Cotizador</span>
                    <h2 class="section-title">Crear cotizacion</h2>
                    <p class="section-subtitle">Agrega productos, ajusta cantidades y genera el total al instante.</p>
                    <p class="quote-session">Sesion activa: <strong id="quote-session-email"></strong></p>
                </div>
                <div class="quote-toolbar-actions">
                    <button class="button button-secondary" type="button" id="quote-clear">Limpiar</button>
                    <button class="button button-secondary" type="button" id="quote-print">Imprimir</button>
                    <button class="button button-secondary" type="button" id="quote-download">Descargar imagen</button>
                    <button class="button" type="button" id="quote-whatsapp">Enviar por WhatsApp</button>
                </div>
            </div>

            <article class="quote-document" id="quote-document">
                <div class="quote-document-header">
                    <div class="quote-brand-block">
                        <img src="img/brand/Logo2.jpeg" alt="PVC Solutions HN" class="quote-logo">
                        <div>
                            <h3>PVC SOLUTIONS</h3>
                            <p>Material de pura calidad al mejor precio</p>
                        </div>
                    </div>
                    <div class="quote-meta">
                        <label>Fecha:
                            <input type="text" id="quote-date" readonly>
                        </label>
                        <label>N. de factura:
                            <input type="text" id="quote-number">
                        </label>
                        <label>Id. del cliente:
                            <input type="text" id="quote-client-id" readonly>
                        </label>
                    </div>
                </div>

                <div class="quote-company">
                    <p>PVC SOLUTIONS HN</p>
                    <p>RESIDENCIAL COSTAS DEL SOL ETAPA 4</p>
                    <p>San Pedro Sula, 21101</p>
                    <p>9407-8458</p>
                </div>

                <div class="quote-people-grid">
                    <label>
                        <span>Vendedor</span>
                        <select id="quote-seller">
                            <option value="">Seleccionar vendedor</option>
                            ${opcionesVendedoresCotizacion()}
                        </select>
                    </label>
                    <label>
                        <span>Cliente</span>
                        <input type="text" id="quote-client" placeholder="Nombre del cliente">
                    </label>
                </div>

                <div class="quote-bot no-print">
                    <div class="quote-bot-head">
                        <div>
                            <strong>Bot de productos</strong>
                            <span>Pega una lista, escribe (10 pvc caoba lisa) o escanea un documento</span>
                        </div>
                    </div>
                    <textarea id="quote-bot-input" rows="4" placeholder="10 pvc caoba lisa&#10;5 cornisa blanco&#10;2 N-008"></textarea>
                    <div class="quote-bot-actions">
                        <button class="button-quote-secondary" type="button" id="quote-bot-upload">📷 Imagen</button>
                        <button class="button-quote-secondary" type="button" id="quote-bot-camera">🎥 Cámara</button>
                        <button class="button" type="button" id="quote-bot-add">Agregar</button>
                    </div>
                    <div id="quote-camera-wrapper" hidden>
                        <video id="quote-camera-video" class="quote-camera-video"></video>
                        <div class="quote-camera-actions">
                            <button class="button-quote-secondary" type="button" id="quote-camera-capture">Capturar</button>
                            <button class="button-quote-secondary" type="button" id="quote-camera-close">Cerrar</button>
                        </div>
                    </div>
                    <p class="quote-bot-status" id="quote-bot-status" role="status"></p>
                    <div class="quote-bot-review" id="quote-bot-review" hidden></div>
                </div>

                <div class="quote-table-wrap">
                    <table class="quote-table" aria-label="Detalle de cotizacion">
                        <thead>
                            <tr>
                                <th class="quote-col-qty">Cant.</th>
                                <th>Descripcion</th>
                                <th class="quote-col-price">Precio por unidad</th>
                                <th class="quote-col-total">Total de linea</th>
                                <th class="quote-col-action no-print"></th>
                            </tr>
                        </thead>
                        <tbody id="quote-lines"></tbody>
                    </table>
                </div>

                <button class="quote-add-line no-print" type="button" id="quote-add-line">Agregar producto</button>

                <div class="quote-summary">
                    <div></div>
                    <div class="quote-summary-box">
                        <label>
                            <span>Total productos</span>
                            <output id="quote-subtotal">L 0.00</output>
                        </label>
                        <label>
                            <span>Descuento (%)</span>
                            <input id="quote-discount" type="number" min="0" max="100" step="0.01" value="0">
                        </label>
                        <label>
                            <span>Descuento aplicado</span>
                            <output id="quote-discount-total">L 0.00</output>
                        </label>
                        <label>
                            <span>Mano de obra</span>
                            <input id="quote-labor" type="number" min="0" step="0.01" value="0">
                        </label>
                        <label class="quote-total-row">
                            <span>Total general</span>
                            <output id="quote-total">L 0.00</output>
                        </label>
                    </div>
                </div>
            </article>
                <div class="toast-container" id="toast-container"></div>
            </div>
        </div>
    </section>
`;

/* Logica principal del cotizador */
function _initCotizadorLogica() {
    const tableBody = document.getElementById('quote-lines');
    if (!tableBody || tableBody.dataset.ready === 'true') return;
    tableBody.dataset.ready = 'true';

    const money = new Intl.NumberFormat('es-HN', {
        style: 'currency',
        currency: 'HNL',
        minimumFractionDigits: 2
    });

    const fields = {
        date: document.getElementById('quote-date'),
        number: document.getElementById('quote-number'),
        clientId: document.getElementById('quote-client-id'),
        seller: document.getElementById('quote-seller'),
        client: document.getElementById('quote-client'),
        discount: document.getElementById('quote-discount'),
        discountTotal: document.getElementById('quote-discount-total'),
        labor: document.getElementById('quote-labor'),
        subtotal: document.getElementById('quote-subtotal'),
        total: document.getElementById('quote-total')
    };

    
    const quoteBot = {
        input: document.getElementById('quote-bot-input'),
        add: document.getElementById('quote-bot-add'),
        status: document.getElementById('quote-bot-status'),
        review: document.getElementById('quote-bot-review'),
        upload: document.getElementById('quote-bot-upload'),
        camera: document.getElementById('quote-bot-camera')
    };

    const quoteScan = {
        upload: null,
        camera: null,
        cameraStream: null,
        videoElement: document.getElementById('quote-camera-video'),
        wrapper: document.getElementById('quote-camera-wrapper'),
        capture: document.getElementById('quote-camera-capture'),
        close: document.getElementById('quote-camera-close')
    };

    let isAdmin = false;

    

    
    
    
    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        toast.textContent = message;

        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    function optimizarImagen(file, maxMB = 2) {
        return new Promise((resolve) => {
            if (!file.type.startsWith('image/')) return resolve(file);

            const maxBytes = maxMB * 1024 * 1024;
            if (file.size <= maxBytes) return resolve(file);

            const img = new Image();
            const url = URL.createObjectURL(file);

            img.onload = () => {
                URL.revokeObjectURL(url);

                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                const MAX_SIZE = 1920;
                if (width > height && width > MAX_SIZE) {
                    height *= MAX_SIZE / width;
                    width = MAX_SIZE;
                } else if (height > MAX_SIZE) {
                    width *= MAX_SIZE / height;
                    height = MAX_SIZE;
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                canvas.toBlob((blob) => {
                    if (!blob) return resolve(file);
                    const newFile = new File([blob], file.name.replace(/\.[^/.]+$/, ".jpg"), {
                        type: 'image/jpeg',
                        lastModified: Date.now()
                    });
                    resolve(newFile);
                }, 'image/jpeg', 0.7);
            };
            img.onerror = () => resolve(file);
            img.src = url;
        });
    }

    function getSupabaseClient() {
        const { url, publishableKey } = supabaseCotizacionesConfig;
        const hasConfig = url.startsWith('https://') && (publishableKey.startsWith('sb_') || publishableKey.startsWith('eyJ'));
        if (!hasConfig || !window.supabase) return null;

        if (!window.pvcSharedSupabaseClient) {
            window.pvcSharedSupabaseClient = window.supabase.createClient(url, publishableKey);
        }
        return window.pvcSharedSupabaseClient;
    }

    function withSupabaseTimeout(requestPromise, fallbackMessage, timeoutMs = SUPABASE_REQUEST_TIMEOUT_MS) {
        const timeout = new Promise((_, reject) => {
            setTimeout(() => reject(new Error(fallbackMessage || 'La consulta al servicio de cotizaciones tardó demasiado.')), timeoutMs);
        });

        return Promise.race([requestPromise, timeout]);
    }

    async function invokeGeminiOcrFunction(body) {
        const client = getSupabaseClient();
        if (!client) {
            throw new Error('Supabase no está configurado para cotizaciones.');
        }

        const endpoint = `${supabaseCotizacionesConfig.url}/functions/v1/gemini-vision-ocr`;

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            });

            const rawText = await response.text();
            let data = rawText;

            try {
                data = rawText ? JSON.parse(rawText) : null;
            } catch (_) {
                // Keep raw text when the gateway does not return JSON.
            }

            if (!response.ok) {
                return {
                    data: null,
                    error: {
                        status: response.status,
                        statusText: response.statusText,
                        endpoint,
                        body: data
                    }
                };
            }

            return { data, error: null };
        } catch (error) {
            return {
                data: null,
                error: {
                    endpoint,
                    message: error?.message || 'No se pudo conectar con la función Gemini.'
                }
            };
        }
    }

    function describeGeminiFunctionError(error) {
        if (!error) return 'Error desconocido en la función Gemini.';

        const status = error.status ? `HTTP ${error.status}` : '';
        const body = error.body;
        const bodyMessage = body?.error?.message
            || body?.error
            || body?.message
            || body?.msg
            || body?.detail?.error?.message
            || body?.detail?.message
            || body?.detail;
        const message = error.message || bodyMessage || error.statusText || 'La función Gemini no respondió correctamente.';
        const detail = typeof message === 'string' ? message : JSON.stringify(message);

        return [status, detail].filter(Boolean).join(': ');
    }

    async function findProductWithGemini(query) {
        const client = getSupabaseClient();
        if (!client) {
            throw new Error('Supabase no está configurado para cotizaciones.');
        }

        const catalog = productosCotizacion
            .map(p => `${p.codigo}: ${p.producto}`)
            .join('\n');

        const prompt = `Eres un asistente de ventas. Dado este catálogo de productos:
${catalog}

El vendedor escribió: "${query}"

Responde ÚNICAMENTE con el código del producto más adecuado (ejemplo: N-003).
Elige el que más se parezca aunque no sea exacto. Si no hay coincidencia razonable, responde exactamente: NO_MATCH.
Sin explicaciones, sin puntuación extra. SOLO el código o NO_MATCH.`;

        const { data, error } = await withSupabaseTimeout(
            invokeGeminiOcrFunction({
                query: prompt,
                prompt
            }),
            'La consulta de productos tardó demasiado. Se usará la búsqueda local.',
            GEMINI_PRODUCT_TIMEOUT_MS
        );

        if (error || !data) {
            console.warn('Gemini product function error:', error);
            return null;
        }

        const rawCode = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
        const code = (rawCode.match(/\bN-\d{3}\b/i) || [])[0] || rawCode.replace(/[^A-Za-z0-9\-]/g, '').trim();
        if (!code || /^NO_MATCH$/i.test(code)) return null;
        return productosCotizacion.find(p => p.codigo === code) || null;
    }

    
    
    

    function findProduct(code) {
        return productosCotizacion.find(item => item.codigo === code) || productosCotizacion[0];
    }

    function normalizeQuoteText(value) {
        return String(value || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9#.\s-]/g, ' ')
            .replace(/([a-z])\1+/g, '$1')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function splitQuoteBotLines(value) {
        return String(value || '')
            .replace(/[\u2018\u2019]/g, "'")
            .replace(/[\u2013\u2014]/g, '-')
            .split(/\n|;/)
            .map(line => line
                .replace(/\s+/g, ' ')
                .replace(/^[\W_]+|[\W_]+$/g, '')
                .trim())
            .filter(line => line.length >= 3)
            .filter(line => /[a-zA-Z0-9\u00C0-\u024F]/.test(line));
    }

    function cleanQuoteBotProductQuery(value) {
        return String(value || '')
            .replace(/\b(?:l|hnl|lp|lps)\s*\.?\s*\d[\d,]*(?:\.\d+)?\b.*$/i, '')
            .replace(/\b\d[\d,]*(?:\.\d+)?\s*(?:l|hnl|lp|lps)\b.*$/i, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function parseQuoteBotLine(line) {
        const cleanLine = line.replace(/\s+/g, ' ').trim();
        let match = cleanLine.match(/^(\d+(?:[.,]\d+)?)\s*(?:x|und|uds|unidades?)?\s+(.+)$/i);

        if (match) {
            return {
                qty: Number(match[1].replace(',', '.')) || 1,
                query: cleanQuoteBotProductQuery(match[2])
            };
        }

        match = cleanLine.match(/^(.+?)\s+(?:x\s*)?(\d+(?:[.,]\d+)?)$/i);
        if (match) {
            return {
                qty: Number(match[2].replace(',', '.')) || 1,
                query: cleanQuoteBotProductQuery(match[1])
            };
        }

        return {
            qty: 1,
            query: cleanQuoteBotProductQuery(cleanLine)
        };
    }

    function isQuoteBotNoiseLine(line) {
        const normalized = normalizeQuoteText(line);
        if (!normalized) return true;

        const noisePatterns = [
            /\b(total|subtotal|descuento|general|factura|facturas|cliente|vendedor|fecha)\b/,
            /\b(agregar|producto|productos|elegir|presiona|captura|pantalla|gracias|confianza)\b/,
            /\b(todas|compras|empresa|extenderan|nombre|cotizacion|sesion|activa)\b/,
            /\b(lps?|hnl)\b/,
            /^[\d\s.,:-]+$/,
            /^[|.,:;\-\s]+$/
        ];

        return noisePatterns.some(pattern => pattern.test(normalized));
    }

    function isQuoteBotHardNoiseLine(line) {
        const normalized = normalizeQuoteText(line);
        return [
            /\bpvc solutions hn\b/,
            /\btotal productos\b/,
            /\btotal general\b/,
            /\bmano de obra\b/,
            /\bflete\b/,
            /\btodas las facturas\b/,
            /\bcompras se extenderan\b/,
            /\bnombre de la empresa\b/,
            /\bagregar producto\b/
        ].some(pattern => pattern.test(normalized));
    }

    function isLikelyQuoteProductLine(line) {
        const parsed = parseQuoteBotLine(line);
        const normalizedQuery = normalizeQuoteText(parsed.query);
        const rawLine = String(line || '');

        if (!normalizedQuery || normalizedQuery.length < 3) return false;
        if (isQuoteBotHardNoiseLine(line) || isQuoteBotHardNoiseLine(parsed.query)) return false;

        const noiseChars = (rawLine.match(/[^a-zA-Z0-9ÁÉÍÓÚáéíóúÑñ\s#-]/g) || []).length;
        const noiseRatio = noiseChars / Math.max(rawLine.length, 1);

        if (noiseRatio > NOISE_RATIO_THRESHOLD && !/\bN-\d{3}\b/i.test(rawLine)) {
            return false;
        }

        const productMatch = findProductByText(parsed.query);
        if (productMatch) return true;

        const compactLine = normalizeQuoteText(line);
        if (/^\d{1,2}\s*[:.]\s*\d{2}(\s*[ap]m)?$/.test(compactLine)) return false;
        if (isQuoteBotNoiseLine(line) || isQuoteBotNoiseLine(parsed.query)) return false;

        const queryTokens = normalizedQuery
            .split(' ')
            .filter(token => token.length > 2 && !/^\d+$/.test(token));

        if (!queryTokens.length) return false;

        const catalogTokens = new Set(
            productosCotizacion
                .flatMap(product => normalizeQuoteText(`${product.codigo} ${product.producto}`).split(' '))
                .filter(token => token.length > 2 && !/^\d+$/.test(token))
        );

        return queryTokens.some(token => catalogTokens.has(token));
    }

    /* Levenshtein para detectar typos (mamo -> marmol, corniza -> cornisa) */
    function levenshtein(a, b) {
        const m = a.length, n = b.length;
        const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
        for (let j = 0; j <= n; j++) dp[0][j] = j;
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                dp[i][j] = a[i - 1] === b[j - 1]
                    ? dp[i - 1][j - 1]
                    : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
            }
        }
        return dp[m][n];
    }

    function fuzzyTokenScore(queryToken, productTokens) {
        /* match exacto o substring */
        if (productTokens.includes(queryToken)) return 3;
        if (productTokens.some(pt => pt.includes(queryToken) || queryToken.includes(pt))) return 2;
        /* typo: levenshtein <= 2 en tokens de longitud similar */
        for (const pt of productTokens) {
            if (Math.abs(pt.length - queryToken.length) > 3) continue;
            const minLen = Math.min(pt.length, queryToken.length);
            const maxDist = minLen <= 4 ? 1 : 2;
            if (levenshtein(queryToken, pt) <= maxDist) return 1.5;
        }
        return 0;
    }

    function normalizeQuoteSearchQuery(value) {
        return normalizeQuoteText(value)
            .replace(/\bconisa(s)?\b/g, 'cornisa$1')
            .replace(/\bcorniza(s)?\b/g, 'cornisa$1')
            .replace(/\bcorni(s|z)a(s)?\b/g, 'cornisa$2')
            .replace(/\bgruve\b/g, 'groove')
            .replace(/\bgrouve\b/g, 'groove')
            .replace(/\btabia\b/g, 'tabla')
            .replace(/\btabiya\b/g, 'tablilla')
            .replace(/\bduroc\b/g, 'durok')
            .replace(/\bsilicone\b/g, 'silicon')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function getProductSearchAliases(product) {
        const aliases = {
            'N-001': ['tablilla groove cafe', 'pvc groove cafe', 'tabla cafe machimbre', 'tablilla cafe machimbre'],
            'N-002': ['tablilla groove roja', 'pvc groove rojo', 'pvc rojo groove', 'tabla groove roja'],
            'N-003': ['tablilla roja', 'tablilla caoba', 'pvc caoba', 'pvc rojo liso', 'pvc roja lisa', 'madera roja lisa'],
            'N-004': ['cornisa blanco', 'cornisa blanca', 'cornisa mate', 'cornisa blanco mate'],
            'N-005': ['cornisa roja', 'cornisa rojo', 'cornisa madera roja', 'conisa roja', 'corniza roja'],
            'N-006': ['cornisa groove', 'cornisa machimbre', 'cornisa madera groove', 'cornisa gruve'],
            'N-007': ['angulo interior', 'angulo pvc', 'angulo blanco pvc'],
            'N-018': ['perfil j cafe', 'j cafe', 'jota cafe'],
            'N-022': ['esquinero blanco', 'esquinero exterior', 'esquina exterior blanco'],
            'N-024': ['union h', 'union blanco', 'h blanco'],
            'N-025': ['perfil j blanco', 'j blanco', 'jota blanco'],
            'N-017': ['lamina marmol', 'lamina uv', 'lamina pvc marmol', 'marmol blanco'],
            'N-026': ['wpc', 'lamina wpc', 'revestimiento wpc'],
            'N-034': ['durok', 'duroc', 'lamina durok'],
            'N-037': ['piso vinil', 'piso vinilico', 'piso pvc pegamento'],
            'N-038': ['piso spc', 'spc clip', 'piso sistema clip'],
            'N-008': ['furring', 'furing', 'canal furring'],
            'N-009': ['angulo tabla yeso', 'angulo metalico'],
            'N-010': ['canal carga', 'canal de carga'],
            'N-023': ['paral', 'paral medio'],
            'N-027': ['tubo 2x1', 'tubos 2x1'],
            'N-028': ['solera 4p', 'solera'],
            'N-035': ['canaleta 4', 'canaleta de 4'],
            'N-040': ['poste medio', 'poste tabla yeso'],
            'N-011': ['tornillo tapicero', 'tapicero punta fina'],
            'N-012': ['frijolito broca', 'tornillo broca', 'broca 7'],
            'N-013': ['frijolito fino', 'tornillo fino', 'punta fina'],
            'N-019': ['clavos', 'clavo'],
            'N-020': ['alambre galvanizado', 'libra alambre'],
            'N-031': ['tornillo zinc', 'zinc'],
            'N-039': ['clips tablilla', 'clip pvc'],
            'N-021': ['sicaflex', 'cinta sicaflex'],
            'N-029': ['pegamento', 'masilla', 'cubeta'],
            'N-030': ['silicon blanco', 'silicona blanca'],
            'N-032': ['mano de obra', 'instalacion'],
            'N-033': ['flete', 'transporte', 'envio']
        };

        return [product.producto, product.grupo, ...(aliases[product.codigo] || [])]
            .map(normalizeQuoteSearchQuery);
    }

    function getQueryIntent(queryTokens) {
        const hasNear = (words) => queryTokens.some(token =>
            words.some(word => token === word || levenshtein(token, word) <= (Math.min(token.length, word.length) <= 5 ? 1 : 2))
        );

        if (hasNear(['cornisa', 'conisa', 'corniza'])) return 'cornisa';
        if (hasNear(['tablilla', 'tabla', 'pvc'])) return 'tablilla';
        if (hasNear(['perfil', 'jota', 'union', 'esquinero', 'angulo'])) return 'remate';
        if (hasNear(['lamina', 'marmol', 'durok', 'wpc'])) return 'lamina';
        if (hasNear(['piso', 'vinil', 'spc'])) return 'piso';
        if (hasNear(['furring', 'canal', 'paral', 'solera', 'tubo', 'canaleta', 'poste'])) return 'metal';
        if (hasNear(['tornillo', 'broca', 'frijolito', 'clavo', 'alambre', 'clip'])) return 'fijacion';
        if (hasNear(['silicon', 'sicaflex', 'pegamento', 'masilla'])) return 'sellador';
        return '';
    }

    function getProductIntent(product) {
        const group = normalizeQuoteSearchQuery(product.grupo);
        const name = normalizeQuoteSearchQuery(product.producto);
        if (group.includes('cornisas')) return name.includes('cornisa') ? 'cornisa' : 'remate';
        if (group.includes('tablilla')) return 'tablilla';
        if (group.includes('laminas')) return 'lamina';
        if (group.includes('pisos')) return 'piso';
        if (group.includes('perfileria')) return 'metal';
        if (group.includes('tornillos')) return 'fijacion';
        if (group.includes('selladores')) return 'sellador';
        return '';
    }

    function scoreProductByText(normalizedQuery, queryTokens, product) {
        const aliases = getProductSearchAliases(product);
        const productTokens = aliases.join(' ').split(' ').filter(Boolean);
        let score = queryTokens.reduce((sum, token) => sum + fuzzyTokenScore(token, productTokens), 0);

        for (const alias of aliases) {
            if (normalizedQuery === alias) score += 10;
            else if (alias.includes(normalizedQuery) || normalizedQuery.includes(alias)) score += 5;

            const aliasTokens = alias.split(' ').filter(token => token.length > 2);
            const matchedAliasTokens = queryTokens.filter(token => fuzzyTokenScore(token, aliasTokens) >= 1.5).length;
            if (aliasTokens.length && matchedAliasTokens === Math.min(queryTokens.length, aliasTokens.length)) {
                score += 3;
            }
        }

        const queryIntent = getQueryIntent(queryTokens);
        const productIntent = getProductIntent(product);
        if (queryIntent && productIntent) {
            score += queryIntent === productIntent ? 5 : -6;
        }

        return score;
    }

    function findProductByText(query) {
        const normalizedQuery = normalizeQuoteSearchQuery(query);
        if (!normalizedQuery) return null;

        const codeMatch = normalizedQuery.match(/\bn\s*-?\s*(\d{1,3})\b/);
        if (codeMatch) {
            const code = `N-${codeMatch[1].padStart(3, '0')}`;
            const productByCode = productosCotizacion.find(item => item.codigo === code);
            if (productByCode) return productByCode;
        }

        const exactProduct = productosCotizacion.find(product => {
            const productName = normalizeQuoteText(product.producto);
            return normalizedQuery === productName || normalizedQuery.startsWith(`${productName} `);
        });
        if (exactProduct) return exactProduct;

        const synonymMatch = productoSinonimos.find(s => s.terminos.test(normalizedQuery));
        if (synonymMatch) {
            const productBySynonym = productosCotizacion.find(p => p.codigo === synonymMatch.codigo);
            if (productBySynonym) return productBySynonym;
        }

        const queryTokens = normalizedQuery
            .split(' ')
            .filter(token => token.length > 1 && !/^\d/.test(token))
            .filter(token => !['de', 'del', 'la', 'el', 'para', 'por', 'pvc'].includes(token));

        if (!queryTokens.length) return null;

        let bestMatch = null;
        let bestScore = 0;
        let secondBestScore = 0;

        productosCotizacion.forEach(product => {
            const score = scoreProductByText(normalizedQuery, queryTokens, product);

            if (score > bestScore) {
                secondBestScore = bestScore;
                bestScore = score;
                bestMatch = product;
            } else if (score > secondBestScore) {
                secondBestScore = score;
            }
        });

        const minimumScore = Math.max(3, Math.ceil(queryTokens.length * MATCH_SCORE_MULTIPLIER));
        const isClearlyBetter = bestScore >= secondBestScore + 1.5 || bestScore >= 8;

        return bestScore >= minimumScore && isClearlyBetter ? bestMatch : null;
    }

    function clearQuoteBotReview() {
        if (!quoteBot.review) return;
        quoteBot.review.hidden = true;
        quoteBot.review.innerHTML = '';
    }

    function renderQuoteBotReview(items) {
        if (!quoteBot.review) return;

        if (!items.length) {
            clearQuoteBotReview();
            return;
        }

        quoteBot.review.hidden = false;
        quoteBot.review.innerHTML = `
            <strong>Productos no hallados</strong>
            ${items.map((item, index) => `
                <div class="quote-bot-review-item" data-index="${index}" data-line="${escaparHtmlCotizacion(item.line)}">
                    <span>No se halló: "${escaparHtmlCotizacion(item.line)}"</span>
                    <input class="quote-bot-review-qty" type="number" min="0" step="0.01" value="${item.qty}">
                    <select class="quote-bot-review-product">
                        <option value="">Elegir producto</option>
                        ${opcionesProductosCotizacion()}
                    </select>
                    <button class="button button-secondary quote-bot-review-add" type="button">Agregar</button>
                </div>
            `).join('')}
        `;
    }

    function syncQuoteBotInputWithReview() {
        if (!quoteBot.input || !quoteBot.review) return;

        const pendingLines = Array.from(quoteBot.review.querySelectorAll('.quote-bot-review-item'))
            .map(item => item.dataset.line || '')
            .filter(Boolean);

        quoteBot.input.value = pendingLines.join('\n');
    }

    /* ── Bot principal: intenta match local primero, luego Gemini ── */
    async function addQuoteBotLines() {
        const lines = splitQuoteBotLines(quoteBot.input?.value)
            .filter(isLikelyQuoteProductLine);
        if (!lines.length) {
            if (quoteBot.status) quoteBot.status.textContent = 'No encontré productos válidos para agregar. Borra texto que no sea producto o escribe el código.';
            return;
        }

        if (quoteBot.add) {
            quoteBot.add.disabled = true;
            quoteBot.add.textContent = 'Buscando...';
        }
        if (quoteBot.status) quoteBot.status.textContent = '';

        const notFound = [];
        let added = 0;
        let geminiError = false;

        try {
            for (const line of lines) {
                const parsed = parseQuoteBotLine(line);

                /* 1. intenta match local primero (rapido, sin red) */
                let product = findProductByText(parsed.query);

                /* 2. si falla, pregunta a Gemini */
                if (!product) {
                    try {
                        product = await findProductWithGemini(parsed.query);
                    } catch (e) {
                        console.warn('Gemini error:', e);
                        geminiError = true;
                    }
                }

                if (!product) {
                    notFound.push({ line, qty: parsed.qty, query: parsed.query });
                    continue;
                }

                createLine(product.codigo, parsed.qty, false);
                added += 1;
            }

            updateTotals();

            if (quoteBot.status) {
                const addedText = added === 1 ? '1 producto agregado.' : `${added} productos agregados.`;
                const notFoundText = notFound.length === 1
                    ? '1 producto no se hallo; elegilo abajo.'
                    : `${notFound.length} productos no se hallaron; elegilos abajo.`;
                const errorText = geminiError ? ' (sin conexion con Gemini, se uso busqueda local)' : '';

                quoteBot.status.textContent = notFound.length
                    ? `${addedText} ${notFoundText}${errorText}`
                    : `${addedText}${errorText}`;
            }

            renderQuoteBotReview(notFound);
            if (added && quoteBot.input) quoteBot.input.value = notFound.map(item => item.line).join('\n');
        } catch (error) {
            console.error('Error agregando productos:', error);
            if (quoteBot.status) quoteBot.status.textContent = 'No se pudieron agregar los productos. Revisa el texto e intenta de nuevo.';
        } finally {
            if (quoteBot.add) {
                quoteBot.add.disabled = false;
                quoteBot.add.textContent = 'Agregar';
            }
        }
    }

    function addSelectedQuoteBotReviewLine(event) {
        const button = event.target.closest('.quote-bot-review-add');
        if (!button) return;

        const item = button.closest('.quote-bot-review-item');
        const productCode = item?.querySelector('.quote-bot-review-product')?.value;
        const qty = Number(item?.querySelector('.quote-bot-review-qty')?.value) || 1;

        if (!productCode) {
            if (quoteBot.status) quoteBot.status.textContent = 'Elegir un producto del catalogo para agregarlo.';
            return;
        }

        createLine(productCode, qty);
        item.remove();

        if (!quoteBot.review?.querySelector('.quote-bot-review-item')) {
            clearQuoteBotReview();
            if (quoteBot.input) quoteBot.input.value = '';
        } else {
            syncQuoteBotInputWithReview();
        }

        if (quoteBot.status) quoteBot.status.textContent = 'Producto elegido y agregado.';
    }

    function formatNumber(value) {
        return money.format(Number(value) || 0);
    }

    function isLineExcludedFromDiscount(line) {
        return ['N-032', 'N-033'].includes(line.product.codigo);
    }

    function createLine(code = 'N-001', qty = 1, shouldUpdate = true) {
        const product = code ? findProduct(code) : null;
        const row = document.createElement('tr');
        row.className = 'quote-line';
        row.innerHTML = `
            <td>
                <input class="quote-qty" type="number" min="0" step="0.01" value="${qty}">
            </td>
            <td>
                <select class="quote-product">
                    <option value="">Seleccionar producto</option>
                    ${opcionesProductosCotizacion()}
                </select>
            </td>
            <td>
                <input class="quote-price" type="number" min="0" step="0.01" value="${product ? product.precio : 0}" readonly>
            </td>
            <td>
                <output class="quote-line-total">L 0.00</output>
            </td>
            <td class="no-print">
                <button class="quote-remove-line" type="button" aria-label="Eliminar linea">X</button>
            </td>
        `;
        row.querySelector('.quote-product').value = product ? product.codigo : '';
        tableBody.appendChild(row);
        if (shouldUpdate) updateTotals();
    }

    function updateLineProduct(row) {
        const code = row.querySelector('.quote-product').value;
        const product = code ? findProduct(code) : null;
        row.querySelector('.quote-price').value = product ? product.precio : 0;
        updateTotals();
    }

    function getLineData(row) {
        const code = row.querySelector('.quote-product').value;
        const product = code ? findProduct(code) : { codigo: '', producto: 'Producto sin seleccionar', precio: 0 };
        const qty = Number(row.querySelector('.quote-qty').value) || 0;
        const price = product.precio || 0;
        row.querySelector('.quote-price').value = price;
        return {
            product,
            qty,
            price,
            total: qty * price
        };
    }

    function getQuoteTotals() {
        const lines = Array.from(tableBody.querySelectorAll('tr')).map(getLineData);
        const productsTotal = lines.reduce((sum, line) => sum + line.total, 0);
        const discountBase = lines
            .filter(line => !isLineExcludedFromDiscount(line))
            .reduce((sum, line) => sum + line.total, 0);
        const discountPercent = Math.min(Math.max(Number(fields.discount.value) || 0, 0), 100);
        const discountTotal = discountBase * (discountPercent / 100);
        const laborTotal = Number(fields.labor.value) || 0;

        return {
            productsTotal,
            discountBase,
            discountPercent,
            discountTotal,
            laborTotal,
            total: productsTotal - discountTotal + laborTotal
        };
    }



    function updateTotals() {
        tableBody.querySelectorAll('tr').forEach(row => {
            const line = getLineData(row);
            row.querySelector('.quote-line-total').textContent = formatNumber(line.total);
        });

        const totals = getQuoteTotals();
        fields.subtotal.textContent = formatNumber(totals.productsTotal);
        fields.discount.value = String(totals.discountPercent);
        fields.discountTotal.textContent = formatNumber(totals.discountTotal);
        fields.total.textContent = formatNumber(totals.total);
    }

    function resetQuote() {
        tableBody.innerHTML = '';
        fields.discount.value = 0;
        fields.labor.value = 0;
        createLine('', 1);
        
        const now = new Date();
        fields.date.value = now.toLocaleString('es-HN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        fields.number.value = String(Math.floor(100000 + Math.random() * 900000));
        fields.clientId.value = fields.number.value;
        
        updateTotals();
    }

    function getPrintableValue(control) {
        if (control.tagName === 'SELECT') {
            const selected = control.options[control.selectedIndex];
            return selected && control.value ? selected.text.replace(/^N-\d+\s+-\s+/, '') : '';
        }

        if (control.tagName === 'OUTPUT') {
            return control.textContent;
        }

        return control.value;
    }

    function convertControlsToText(source, copy) {
        const sourceControls = source.querySelectorAll('input, select, output');

        copy.querySelectorAll('input, select, output').forEach((control, index) => {
            const sourceControl = sourceControls[index] || control;
            const span = document.createElement('span');
            span.className = `quote-print-value ${sourceControl.className || ''}`.trim();
            span.textContent = getPrintableValue(sourceControl);
            control.replaceWith(span);
        });
    }

    function buildPrintInvoiceCopy() {
        const source = document.getElementById('quote-document');
        if (!source) return null;

        const copy = source.cloneNode(true);
        copy.removeAttribute('id');
        copy.classList.add('quote-print-copy');
        copy.querySelectorAll('.no-print').forEach(element => element.remove());
        convertControlsToText(source, copy);
        return copy;
    }

    function preparePrintSheet() {
        document.querySelector('.quote-print-sheet')?.remove();
        if (document.getElementById("quote-private-shell")?.hidden) return;

        const sheet = document.createElement('div');
        sheet.className = 'quote-print-sheet';

        const firstCopy = buildPrintInvoiceCopy();
        const secondCopy = buildPrintInvoiceCopy();
        if (!firstCopy || !secondCopy) return;

        sheet.append(firstCopy, secondCopy);
        document.body.appendChild(sheet);
    }

    function printQuote() {
        updateTotals();
        preparePrintSheet();
        window.print();
    }

    function buildWhatsAppText() {
        const rows = Array.from(tableBody.querySelectorAll('tr'))
            .map(getLineData)
            .filter(line => line.qty > 0)
            .map(line => `- ${line.qty} x ${line.product.producto} (${formatNumber(line.price)}): ${formatNumber(line.total)}`)
            .join('\n');

        const totals = getQuoteTotals();

        return [
            'Hola, quiero generar esta cotizacion:',
            `Factura: ${fields.number.value}`,
            `Cliente: ${fields.client.value || 'Sin nombre'}`,
            `Vendedor: ${fields.seller.value || 'Sin vendedor'}`,
            '',
            rows || 'Sin productos agregados.',
            '',
            `Total productos: ${formatNumber(totals.productsTotal)}`,
            `Descuento (${totals.discountPercent}%): -${formatNumber(totals.discountTotal)}`,
            `Mano de obra: ${formatNumber(totals.laborTotal)}`,
            `Total general: ${formatNumber(totals.total)}`
        ].join('\n');
    }

    function getQuoteRows() {
        return Array.from(tableBody.querySelectorAll('tr'))
            .map(getLineData)
            .filter(line => line.product.codigo && line.qty > 0);
    }

    function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
        const words = String(text).split(' ');
        let line = '';
        let currentY = y;

        words.forEach(word => {
            const testLine = line ? `${line} ${word}` : word;
            if (ctx.measureText(testLine).width > maxWidth && line) {
                ctx.fillText(line, x, currentY);
                line = word;
                currentY += lineHeight;
            } else {
                line = testLine;
            }
        });

        if (line) ctx.fillText(line, x, currentY);
        return currentY + lineHeight;
    }

    function getWrappedCanvasLines(ctx, text, maxWidth) {
        const words = String(text).split(' ');
        const lines = [];
        let line = '';

        words.forEach(word => {
            const testLine = line ? `${line} ${word}` : word;
            if (ctx.measureText(testLine).width > maxWidth && line) {
                lines.push(line);
                line = word;
            } else {
                line = testLine;
            }
        });

        if (line) lines.push(line);
        return lines.length || 1;
    }

    function drawFallbackLogo(ctx) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(95, 95, 58, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#0d2b47';
        ctx.stroke();
        ctx.fillStyle = '#2e8bbd';
        ctx.font = '700 26px Segoe UI, Arial';
        ctx.textAlign = 'center';
        ctx.fillText('PVC', 95, 91);
        ctx.fillStyle = '#0d2b47';
        ctx.font = '700 15px Segoe UI, Arial';
        ctx.fillText('SOLUTIONS', 95, 114);
        ctx.restore();
    }

    function loadQuoteLogo() {
        return new Promise(resolve => {
            if (window.location.protocol === 'file:') {
                resolve(null);
                return;
            }

            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = 'img/brand/Logo2.jpeg';
        });
    }

    function saveCanvasAsPng(canvas, filename) {
        const downloadBlob = blob => {
            if (!blob) {
                alert('No se pudo generar la imagen. Proba abrir la pagina desde un servidor local o GitHub Pages.');
                return;
            }

            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.download = filename;
            link.href = url;
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        };

        try {
            canvas.toBlob(downloadBlob, 'image/png');
        } catch (error) {
            alert('No se pudo descargar la imagen en modo local. Proba abriendo la pagina con Live Server o desde GitHub Pages.');
        }
    }

    async function downloadQuoteImage() {
        const rows = getQuoteRows();
        const width = 1200;
        const measureCanvas = document.createElement('canvas');
        const measureCtx = measureCanvas.getContext('2d');
        measureCtx.font = '16px Segoe UI, Arial';
        const rowHeights = rows.map(line => Math.max(34, getWrappedCanvasLines(measureCtx, line.product.producto, 520) * 18 + 16));
        const rowsHeight = rowHeights.reduce((sum, rowHeight) => sum + rowHeight, 0);
        const height = Math.max(860, 760 + rowsHeight);
        const canvas = document.createElement('canvas');
        const scale = 2;
        canvas.width = width * scale;
        canvas.height = height * scale;

        const ctx = canvas.getContext('2d');
        ctx.scale(scale, scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);

        const logo = await loadQuoteLogo();
        if (logo) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(95, 95, 60, 0, Math.PI * 2);
            ctx.clip();
            ctx.drawImage(logo, 35, 35, 120, 120);
            ctx.restore();
        } else {
            drawFallbackLogo(ctx);
        }

        ctx.fillStyle = '#00284c';
        ctx.font = '700 26px Segoe UI, Arial';
        ctx.fillText('PVC SOLUTIONS', 190, 78);
        ctx.font = '18px Segoe UI, Arial';
        ctx.fillText('Material de pura calidad al mejor precio', 190, 106);

        ctx.font = '700 18px Segoe UI, Arial';
        ctx.fillText('Fecha:', 820, 72);
        ctx.fillText(fields.date.value, 930, 72);
        ctx.fillText('N. de factura:', 820, 106);
        ctx.fillText(fields.number.value, 975, 106);
        ctx.fillText('Id. del cliente:', 820, 140);
        ctx.fillText(fields.clientId.value || '', 975, 140);

        ctx.strokeStyle = '#0d2b47';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(34, 180);
        ctx.lineTo(width - 34, 180);
        ctx.stroke();

        ctx.fillStyle = '#001b35';
        ctx.font = '17px Segoe UI, Arial';
        ctx.fillText('PVC SOLUTIONS HN', 190, 222);
        ctx.fillText('RESIDENCIAL COSTAS DEL SOL ETAPA 4', 190, 252);
        ctx.fillText('San Pedro Sula, 21101', 190, 282);
        ctx.fillText('9407-8458', 190, 312);

        ctx.fillStyle = '#1b5f98';
        ctx.fillRect(34, 342, 560, 34);
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 19px Segoe UI, Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Vendedor', 174, 365);
        ctx.fillText('Cliente', 454, 365);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#c6eafa';
        ctx.fillRect(34, 376, 560, 34);
        ctx.fillStyle = '#001b35';
        ctx.font = '18px Segoe UI, Arial';
        ctx.fillText(fields.seller.value || '', 48, 399);
        ctx.fillText(fields.client.value || '', 328, 399);

        const tableY = 460;
        ctx.fillStyle = '#0d6da9';
        ctx.fillRect(34, tableY, width - 68, 36);
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 17px Segoe UI, Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Cant.', 92, tableY + 24);
        ctx.fillText('Descripcion', 430, tableY + 24);
        ctx.fillText('Precio por unidad', 830, tableY + 24);
        ctx.fillText('Total de linea', 1040, tableY + 24);
        ctx.textAlign = 'left';

        ctx.font = '16px Segoe UI, Arial';
        let y = tableY + 36;
        rows.forEach((line, index) => {
            const rowHeight = rowHeights[index];
            ctx.fillStyle = index % 2 === 0 ? '#c6eafa' : '#ffffff';
            ctx.fillRect(34, y, width - 68, rowHeight);
            ctx.fillStyle = '#001b35';
            ctx.fillText(String(line.qty), 48, y + 23);
            wrapCanvasText(ctx, line.product.producto, 190, y + 23, 520, 18);
            ctx.textAlign = 'right';
            ctx.fillText(formatNumber(line.price), 900, y + 23);
            ctx.font = '700 16px Segoe UI, Arial';
            ctx.fillText(formatNumber(line.total), width - 54, y + 23);
            ctx.font = '16px Segoe UI, Arial';
            ctx.textAlign = 'left';
            y += rowHeight;
        });

        const totals = getQuoteTotals();
        y += 18;
        ctx.strokeStyle = '#0d2b47';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(34, y);
        ctx.lineTo(width - 34, y);
        ctx.stroke();

        y += 34;
        ctx.font = '700 18px Segoe UI, Arial';
        ctx.textAlign = 'right';
        ctx.fillStyle = '#001b35';
        ctx.fillText('Total productos', 925, y);
        ctx.fillStyle = '#c6eafa';
        ctx.fillRect(950, y - 24, 196, 30);
        ctx.fillStyle = '#001b35';
        ctx.font = '17px Segoe UI, Arial';
        ctx.fillText(formatNumber(totals.productsTotal), 1134, y);

        y += 38;
        ctx.font = '700 18px Segoe UI, Arial';
        ctx.fillText(`Descuento (${totals.discountPercent}%)`, 925, y);
        ctx.fillStyle = '#c6eafa';
        ctx.fillRect(950, y - 24, 196, 30);
        ctx.fillStyle = '#001b35';
        ctx.font = '17px Segoe UI, Arial';
        ctx.fillText(`-${formatNumber(totals.discountTotal)}`, 1134, y);

        y += 38;
        ctx.font = '700 18px Segoe UI, Arial';
        ctx.fillText('Mano de obra', 925, y);
        ctx.fillStyle = '#c6eafa';
        ctx.fillRect(950, y - 24, 196, 30);
        ctx.fillStyle = '#001b35';
        ctx.font = '17px Segoe UI, Arial';
        ctx.fillText(formatNumber(totals.laborTotal), 1134, y);

        y += 44;
        ctx.font = '700 20px Segoe UI, Arial';
        ctx.fillText('Total general', 925, y);
        ctx.fillStyle = '#c6eafa';
        ctx.fillRect(950, y - 27, 196, 34);
        ctx.fillStyle = '#001b35';
        ctx.fillText(formatNumber(totals.total), 1134, y);

        ctx.textAlign = 'center';
        ctx.font = '17px Segoe UI, Arial';
        ctx.fillText('Todas las facturas de compras se extenderan a nombre de la empresa: PVC SOLUTIONS HN', width / 2, height - 74);
        ctx.font = '700 20px Segoe UI, Arial';
        ctx.fillText('Gracias por su confianza.', width / 2, height - 36);

        saveCanvasAsPng(canvas, `cotizacion-${fields.number.value || 'pvc-solutions'}.png`);
    }

    function fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const result = String(reader.result || '');
                const base64 = result.split(',')[1] || '';
                if (!base64) {
                    reject(new Error('No se pudo leer la imagen para Gemini Vision.'));
                    return;
                }
                resolve(base64);
            };
            reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
            reader.readAsDataURL(file);
        });
    }

    async function preprocessImageForGemini(file) {
        const imageUrl = URL.createObjectURL(file);

        try {
            const image = await new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = () => reject(new Error('No se pudo cargar la imagen para procesarla.'));
                img.src = imageUrl;
            });

            const maxDimension = IMAGE_MAX_DIMENSION;
            const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
            const width = Math.max(1, Math.round(image.naturalWidth * scale));
            const height = Math.max(1, Math.round(image.naturalHeight * scale));

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            if (!ctx) throw new Error('No se pudo preparar el canvas para OCR.');

            ctx.drawImage(image, 0, 0, width, height);
            const imageData = ctx.getImageData(0, 0, width, height);
            const data = imageData.data;

            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const gray = Math.min(255, Math.max(0, (r * 0.299) + (g * 0.587) + (b * 0.114)));
                const adjusted = Math.min(255, Math.max(0, (gray - IMAGE_CONTRAST_MIDPOINT) * IMAGE_CONTRAST_FACTOR + IMAGE_CONTRAST_MIDPOINT));

                data[i] = adjusted;
                data[i + 1] = adjusted;
                data[i + 2] = adjusted;
            }

            ctx.putImageData(imageData, 0, 0);

            const processedBlob = await new Promise((resolve, reject) => {
                canvas.toBlob(blob => {
                    if (!blob) {
                        reject(new Error('No se pudo generar la imagen procesada.'));
                        return;
                    }
                    resolve(blob);
                }, file.type || 'image/jpeg', IMAGE_QUALITY);
            });

            return new File([processedBlob], file.name || 'cotizacion-ocr.jpg', {
                type: processedBlob.type || file.type || 'image/jpeg'
            });
        } finally {
            URL.revokeObjectURL(imageUrl);
        }
    }

    async function recognizeImageWithGeminiVision(file) {
        const processedFile = await preprocessImageForGemini(file);
        const base64 = await fileToBase64(processedFile);
        const mimeType = processedFile.type || file.type || 'image/jpeg';
        const imageDataUrl = `data:${mimeType};base64,${base64}`;
        const prompt = 'Lee esta imagen como una lista de cotización de productos. Devuelve SOLO líneas que parezcan productos reales. Usa formato simple: "cantidad descripción". Ignora encabezados, totales, fechas, nombres, números de factura, teléfonos, direcciones, logos y texto de pie de página. Si una línea no parece un producto, omítela. Si no hay productos claros, responde exactamente: NO_TEXT.';

        const client = getSupabaseClient();
        if (!client) {
            throw new Error('Supabase no está configurado.');
        }

        const { data, error } = await withSupabaseTimeout(
            invokeGeminiOcrFunction({
                query: prompt,
                prompt,
                imageBase64: base64,
                imageDataUrl,
                mimeType,
                mode: 'vision'
            }),
            'La consulta a Gemini tardó demasiado.',
            15000
        );

        if (error) {
            throw new Error(describeGeminiFunctionError(error));
        }

        if (!data) {
            throw new Error('Respuesta vacía de Gemini.');
        }

        const text = data?.candidates?.[0]?.content?.parts?.map(part => part?.text || '').join('\n') || '';

        if (!text || /NO_TEXT/i.test(text)) {
            return [];
        }

        return splitQuoteBotLines(text)
            .filter(isLikelyQuoteProductLine)
            .map(line => {
                const parsed = parseQuoteBotLine(line);
                return {
                    qty: Number(parsed.qty) || 1,
                    description: parsed.query
                };
            })
            .filter(item => item.description && item.description.length >= 2);
    }

    async function recognizeImageWithTesseract(file) {
        if (!window.Tesseract?.recognize) {
            throw new Error('OCR local no disponible.');
        }

        const cleanFile = new File([file], 'ocr.jpg', { type: file.type || 'image/jpeg' });

        let lastTesseractUpdate = 0;
        const result = await window.Tesseract.recognize(cleanFile, 'spa', {
            logger: message => {
                if (quoteBot.status && message.status === 'recognizing text') {
                    const now = Date.now();
                    if (now - lastTesseractUpdate > 200) {
                        lastTesseractUpdate = now;
                        const percent = Math.round((message.progress || 0) * 100);
                        quoteBot.status.textContent = `Reconociendo texto... ${percent}%`;
                    }
                }
            }
        });

        const text = result?.data?.text || '';
        const lines = splitQuoteBotLines(text)
            .filter(isLikelyQuoteProductLine)
            .map(line => {
                const parsed = parseQuoteBotLine(line);
                return {
                    qty: Number(parsed.qty) || 1,
                    description: parsed.query
                };
            })
            .filter(item => item.description && item.description.length >= 2);

        return lines;
    }

    async function handleImageUpload(file) {
        if (!file.type.startsWith('image/')) {
            if (quoteBot.status) quoteBot.status.textContent = 'Por favor sube una imagen válida.';
            return;
        }

        if (quoteBot.status) quoteBot.status.textContent = 'Analizando imagen con IA...';
        if (quoteBot.upload) quoteBot.upload.disabled = true;
        if (quoteBot.camera) quoteBot.camera.disabled = true;

        try {
            const hasLocalOcr = Boolean(window.Tesseract?.recognize);

            if (getSupabaseClient()) {
                if (quoteBot.status) quoteBot.status.textContent = 'Usando Gemini Vision para leer la imagen...';

                try {
                    let scannedProducts = await recognizeImageWithGeminiVision(file);
                    scannedProducts = scannedProducts
                        .filter(item => isLikelyQuoteProductLine(`${item.qty} ${item.description}`));

                    if (scannedProducts.length) {
                        if (quoteBot.input) {
                            const existing = quoteBot.input.value.trim();
                            const newLines = scannedProducts
                                .map(p => `${p.qty} ${p.description}`)
                                .join('\n');
                            quoteBot.input.value = existing ? `${existing}\n${newLines}` : newLines;
                        }

                        if (quoteBot.status) {
                            quoteBot.status.textContent = `Gemini Vision detectó ${scannedProducts.length} productos. Presiona Agregar para procesarlos.`;
                        }
                        return;
                    }

                    if (quoteBot.status) {
                        quoteBot.status.textContent = 'Gemini Vision no encontró productos claros. Intentando OCR local...';
                    }
                } catch (visionError) {
                    console.error('Error en Gemini Vision:', visionError);
                    if (quoteBot.status) {
                        const detail = visionError?.message || 'Error desconocido al procesar la imagen.';
                        if (/429|cuota|límite/i.test(detail)) {
                            quoteBot.status.textContent = 'Gemini Vision está fuera de cuota. Intentando OCR local...';
                        } else {
                            quoteBot.status.textContent = `Gemini Vision falló: ${detail}. Intentando OCR local...`;
                        }
                    }
                }
            } else if (quoteBot.status) {
                quoteBot.status.textContent = 'Usando OCR local...';
            }

            if (hasLocalOcr) {
                try {
                    let scannedProducts = await recognizeImageWithTesseract(file);
                    scannedProducts = scannedProducts
                        .filter(item => isLikelyQuoteProductLine(`${item.qty} ${item.description}`));

                    if (scannedProducts.length) {
                        if (quoteBot.input) {
                            const existing = quoteBot.input.value.trim();
                            const newLines = scannedProducts
                                .map(p => `${p.qty} ${p.description}`)
                                .join('\n');
                            quoteBot.input.value = existing ? `${existing}\n${newLines}` : newLines;
                        }

                        if (quoteBot.status) {
                            quoteBot.status.textContent = `OCR local detectó ${scannedProducts.length} productos. Presiona Agregar para procesarlos.`;
                        }
                        return;
                    }

                    if (quoteBot.status) {
                        quoteBot.status.textContent = 'OCR local no encontró productos claros en la imagen.';
                    }
                } catch (ocrError) {
                    console.error('Error en OCR local:', ocrError);
                    if (quoteBot.status) {
                        quoteBot.status.textContent = 'No se pudo leer la imagen con OCR local.';
                    }
                }
            } else if (quoteBot.status) {
                quoteBot.status.textContent = 'OCR local no está disponible. Recarga la página e intenta de nuevo.';
            }
        } catch (error) {
            console.error('Error escaneando imagen:', error);
            if (quoteBot.status) quoteBot.status.textContent = 'Error al procesar la imagen: ' + (error?.message || 'intenta otra imagen');
        } finally {
            if (quoteBot.upload) quoteBot.upload.disabled = false;
            if (quoteBot.camera) quoteBot.camera.disabled = false;
        }
    }

    async function startCamera() {
        try {
            if (quoteBot.camera) quoteBot.camera.disabled = true;
            quoteScan.cameraStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment' }
            });
            quoteScan.videoElement.srcObject = quoteScan.cameraStream;
            quoteScan.wrapper.hidden = false;
            if (quoteBot.status) quoteBot.status.textContent = 'Cámara abierta. Apunta al documento y presiona Capturar.';
        } catch (error) {
            console.error('Error accediendo a la cámara:', error);
            if (quoteBot.status) {
                quoteBot.status.textContent = 'No se pudo acceder a la cámara. Intenta subir una imagen en su lugar.';
            }
            if (quoteBot.camera) quoteBot.camera.disabled = false;
        }
    }

    function stopCamera() {
        if (quoteScan.cameraStream) {
            quoteScan.cameraStream.getTracks().forEach(track => track.stop());
            quoteScan.cameraStream = null;
        }
        quoteScan.wrapper.hidden = true;
        if (quoteBot.camera) quoteBot.camera.disabled = false;
        if (quoteBot.status) quoteBot.status.textContent = '';
    }

    function captureFromCamera() {
        const canvas = document.createElement('canvas');
        canvas.width = quoteScan.videoElement.videoWidth;
        canvas.height = quoteScan.videoElement.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(quoteScan.videoElement, 0, 0);

        canvas.toBlob(blob => {
            stopCamera();
            handleImageUpload(blob);
        }, 'image/jpeg', 0.9);
    }

    tableBody.addEventListener('input', event => {
        if (event.target.matches('.quote-qty')) updateTotals();
    });

    fields.discount?.addEventListener('input', updateTotals);
    fields.labor?.addEventListener('input', updateTotals);

    tableBody.addEventListener('change', event => {
        if (event.target.matches('.quote-product')) updateLineProduct(event.target.closest('tr'));
    });

    tableBody.addEventListener('click', event => {
        if (!event.target.matches('.quote-remove-line')) return;
        event.target.closest('tr').remove();
        updateTotals();
    });

    
    
    quoteBot.add?.addEventListener('click', addQuoteBotLines);
    quoteBot.review?.addEventListener('click', addSelectedQuoteBotReviewLine);
    quoteBot.input?.addEventListener('keydown', event => {
        if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) addQuoteBotLines();
    });

    quoteBot.upload?.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e) => {
            const file = e.target.files?.[0];
            if (file) handleImageUpload(file);
        };
        input.click();
    });

    quoteBot.camera?.addEventListener('click', startCamera);
    quoteScan.capture?.addEventListener('click', captureFromCamera);
    quoteScan.close?.addEventListener('click', stopCamera);
    document.getElementById('quote-add-line')?.addEventListener('click', () => createLine('', 1));
    document.getElementById('quote-clear')?.addEventListener('click', resetQuote);
    if (!window.__quotePrintReady) {
        window.__quotePrintReady = true;
        window.addEventListener('beforeprint', () => {
            updateTotals();
            preparePrintSheet();
        });
        window.addEventListener('afterprint', () => {
            document.querySelector('.quote-print-sheet')?.remove();
        });
    }
    document.getElementById('quote-print')?.addEventListener('click', function() {
        // Validacion: vendedor y cliente son obligatorios antes de imprimir
        const sellerVal = (fields.seller?.value || '').trim();
        const clientVal = (fields.client?.value || '').trim();
        const errores = [];
        if (!sellerVal) errores.push('Vendedor');
        if (!clientVal) errores.push('Cliente');

        if (errores.length) {
            // Mostrar toast de validacion (NO afecta descargar imagen ni WhatsApp)
            let toast = document.getElementById('quote-validation-toast');
            if (!toast) {
                toast = document.createElement('div');
                toast.id = 'quote-validation-toast';
                toast.className = 'quote-validation-toast';
                document.body.appendChild(toast);
            }
            toast.textContent = '⚠️ Completa los campos requeridos: ' + errores.join(' y ');
            toast.classList.add('visible');
            clearTimeout(toast._timer);
            toast._timer = setTimeout(function() {
                toast.classList.remove('visible');
            }, 3500);
            // Resaltar campos vacios
            if (!sellerVal && fields.seller) {
                fields.seller.style.outline = '2px solid #c0392b';
                setTimeout(() => { if (fields.seller) fields.seller.style.outline = ''; }, 3000);
            }
            if (!clientVal && fields.client) {
                fields.client.style.outline = '2px solid #c0392b';
                setTimeout(() => { if (fields.client) fields.client.style.outline = ''; }, 3000);
            }
            return; // ← NO continua con la impresion
        }

        printQuote();
    });
    document.getElementById('quote-download')?.addEventListener('click', downloadQuoteImage);
    document.getElementById('quote-whatsapp')?.addEventListener('click', () => {
        window.open(`https://wa.me/50494078458?text=${encodeURIComponent(buildWhatsAppText())}`, '_blank');
    });

    // Generar fecha y numero inicial
    (function rellenarMetadata() {
        const now = new Date();
        fields.date.value = now.toLocaleString('es-HN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        if (!fields.number.value) {
            fields.number.value = String(Math.floor(100000 + Math.random() * 900000));
        }
        fields.clientId.readOnly = true;
        fields.clientId.value = fields.number.value;
    })();
    window.__rellenarMetadataCotizador = function() {
        const now = new Date();
        fields.date.value = now.toLocaleString('es-HN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        if (!fields.number.value) {
            fields.number.value = String(Math.floor(100000 + Math.random() * 900000));
        }
        fields.clientId.value = fields.number.value;
    };

    resetQuote();
    


}

function initAdminShell() {
    const loginSection = document.getElementById('admin-login-section');
    const appSection   = document.getElementById('admin-app-section');
    if (!loginSection || appSection == null) return;

    const loginForm  = document.getElementById('admin-login-form');
    const loginEmail = document.getElementById('admin-login-email');
    const loginPass  = document.getElementById('admin-login-password');
    const loginError = document.getElementById('admin-login-error');
    const logoutBtn  = document.getElementById('admin-logout-btn');
    const sessionInfo= document.getElementById('admin-session-info');

    function getAdminClient() {
        if (!window.supabase) return null;
        if (!window.pvcSharedSupabaseClient) {
            window.pvcSharedSupabaseClient = window.supabase.createClient(
                supabaseCotizacionesConfig.url,
                supabaseCotizacionesConfig.publishableKey
            );
        }
        return window.pvcSharedSupabaseClient;
    }

    function showAdminLogin(msg = '') {
        if (msg) loginError.textContent = msg;
        appSection.hidden = true;
        loginSection.hidden = false;
        
        const sessionBadge = document.getElementById('user-session-badge');
        if (sessionBadge) sessionBadge.hidden = true;
    }

    function showAdminApp(user) {
        loginSection.hidden = true;
        appSection.hidden = false;
        if (sessionInfo) sessionInfo.textContent = user.email || 'Admin';

        const sessionBadge = document.getElementById('user-session-badge');
        const sessionHeaderEmail = document.getElementById('user-session-header-email');
        if (sessionBadge) sessionBadge.hidden = false;
        if (sessionHeaderEmail) sessionHeaderEmail.textContent = user.email || 'Admin';

        // Inicializar Facturas por defecto
        const tryInit = () => {
            if (window.initFacturasAdmin) {
                window.initFacturasAdmin(getAdminClient());
            } else {
                setTimeout(tryInit, 200);
            }
        };
        tryInit();

        // Inicializar cotizador con los datos del usuario logueado
        setTimeout(function() {
            // Llenar fecha, numero de factura e ID automaticamente
            const dateF  = document.getElementById('quote-date');
            const numF   = document.getElementById('quote-number');
            const cidF   = document.getElementById('quote-client-id');
            const sellerF = document.getElementById('quote-seller');

            if (dateF) {
                const now = new Date();
                dateF.value = now.toLocaleString('es-HN', {
                    day: '2-digit', month: '2-digit', year: 'numeric',
                    hour: '2-digit', minute: '2-digit'
                });
            }
            const num = String(Math.floor(100000 + Math.random() * 900000));
            if (numF)  { numF.value  = num; }
            if (cidF)  { cidF.value  = num; cidF.readOnly = true; }

            // Auto-asignar vendedor segun email y bloquearlo
            if (sellerF && user && user.email) {
                const email  = user.email.trim().toLowerCase();
                const seller = vendedoresPorEmailCotizacion[email];
                if (seller) {
                    sellerF.value    = seller;
                    sellerF.disabled = true;
                }
            }
        }, 150);
    }

    // Tabs
    document.querySelectorAll('.admin-tab-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.admin-tab-btn').forEach(function(b) { b.classList.remove('active'); });
            document.querySelectorAll('.admin-tab-panel').forEach(function(p) { p.hidden = true; });
            btn.classList.add('active');
            var panel = document.getElementById('admin-panel-' + btn.dataset.adminTab);
            if (panel) panel.hidden = false;
            if (btn.dataset.adminTab === 'cotizaciones') {
                // Llenar siempre los campos de fecha/numero/cliente al cambiar al tab
                const dateF   = document.getElementById('quote-date');
                const numF    = document.getElementById('quote-number');
                const cidF    = document.getElementById('quote-client-id');
                const sellerF = document.getElementById('quote-seller');

                if (dateF) {
                    const now = new Date();
                    dateF.value = now.toLocaleString('es-HN', {
                        day: '2-digit', month: '2-digit', year: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                    });
                }
                if (numF && !numF.value) {
                    const num = String(Math.floor(100000 + Math.random() * 900000));
                    numF.value = num;
                }
                if (cidF && numF) { cidF.value = numF.value; cidF.readOnly = true; }

                // Re-aplicar vendedor segun sesion activa
                if (sellerF && !sellerF.disabled) {
                    var cl = getAdminClient();
                    if (cl) {
                        cl.auth.getSession().then(function(r) {
                            if (r.data && r.data.session && r.data.session.user) {
                                var em = r.data.session.user.email.trim().toLowerCase();
                                var sv = vendedoresPorEmailCotizacion[em];
                                if (sv) { sellerF.value = sv; sellerF.disabled = true; }
                            }
                        });
                    }
                }
                
                _initCotizadorLogica();
                // Refrescar fecha/numero si ya estaba inicializado pero los campos estan vacios
                if (typeof window.__rellenarMetadataCotizador === 'function') {
                    window.__rellenarMetadataCotizador();
                }
            }
        });
    });

    async function loadSupabase() {
        if (window.supabase) return;
        await new Promise(function(resolve) {
            var s = document.createElement('script');
            s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4';
            s.onload = resolve;
            s.onerror = resolve;
            document.head.appendChild(s);
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            var btn = loginForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = 'Verificando...';
            loginError.textContent = '';
            await loadSupabase();
            var client = getAdminClient();
            if (!client) {
                loginError.textContent = 'Error de conexion.';
                btn.disabled = false;
                btn.textContent = 'Entrar al sistema';
                return;
            }
            var result = await client.auth.signInWithPassword({
                email: loginEmail.value.trim(),
                password: loginPass.value
            });
            if (result.error || !result.data.user) {
                loginError.textContent = 'Correo o contrasena incorrectos.';
                loginPass.value = '';
                btn.disabled = false;
                btn.textContent = 'Entrar al sistema';
                return;
            }
            loginForm.reset();
            btn.disabled = false;
            btn.textContent = 'Entrar al sistema';
            showAdminApp(result.data.user);
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', async function() {
            var client = getAdminClient();
            if (client) await client.auth.signOut();
            showAdminLogin('Sesion cerrada.');
        });
    }

    const globalLogoutBtn = document.getElementById('quote-logout');
    if (globalLogoutBtn) {
        globalLogoutBtn.addEventListener('click', async function() {
            var client = getAdminClient();
            if (client) await client.auth.signOut();
            showAdminLogin('Sesion cerrada.');
        });
    }

    (async function() {
        await loadSupabase();
        var client = getAdminClient();
        if (!client) { showAdminLogin(); return; }
        var result = await client.auth.getSession();
        if (result.data && result.data.session && result.data.session.user) {
            showAdminApp(result.data.session.user);
        } else {
            showAdminLogin();
        }
    })();
}

window.initCotizador = function() {
    initAdminShell();
    // Inicializar logica del cotizador (listeners, tabla, etc.)
    _initCotizadorLogica();
};
