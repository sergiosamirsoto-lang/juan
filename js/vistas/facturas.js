/* ==========================================================================
   Vista: Facturas
   --------------------------------------------------------------------------
   ========================================================================== */

const supabaseFacturasConfig = {
    url: 'https://riepcldqgjtbcronbrcu.supabase.co',
    publishableKey: 'sb_publishable_Amt43kBWaNI-H6mVgoG93Q_Ua6frMKm'
};

const vendedoresPorEmailFacturas = {
    'sergiosamir@pvcsolutionshn.com': 'Sergio Samir',
    'ivethmadrid@pvcsolutionshn.com': 'Iveth Madrid',
    'joseantonio@pvcsolutionshn.com': 'Jose Antonio',
    'sergiovladimir@pvcsolutionshn.com': 'Sergio Vladimir',
    'lidiaamanda@pvcsolutionshn.com': 'Lidia Amanda'
};

function escaparHtmlFacturas(valor) {
    return String(valor)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

window.vistas = window.vistas || {};

window.vistas.facturas = `
    <section class="admin-login-section quote-login-shell" id="admin-login-section">
        <form class="quote-login-card" id="admin-login-form" autocomplete="off">
            <span class="section-eyebrow">Acceso de Facturacion</span>
            <h2 class="section-title">Iniciar sesion</h2>
            <p class="section-subtitle">Esta seccion es unicamente para administracion de facturas.</p>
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
                    <a href="?pagina=cotizaciones" class="admin-tab-btn" style="text-decoration:none; display:flex; align-items:center; gap:0.5rem;" title="Ir a Cotizaciones">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                        Cotizaciones
                    </a>
                    <button class="admin-tab-btn active">Facturas</button>
                </nav>
                <div class="admin-nav-right">
                    <span class="admin-session-info" id="admin-session-info"></span>
                    <button class="button button-sm" id="admin-logout-btn">Cerrar sesion</button>
                </div>
            </div>
        </div>

        <div class="admin-tab-panel active" id="admin-panel-facturas">
            <div class="container section">
                <span class="section-eyebrow">Dashboard</span>
                <h2 class="section-title">Gestion de Facturas</h2>
                <div class="dashboard-stats">
                    <div class="stat-card"><span class="stat-card-icon">📄</span><div class="stat-card-body"><span class="stat-card-value" id="totalFacturas">0</span><span class="stat-card-label">Total</span></div></div>
                    <div class="stat-card"><span class="stat-card-icon">⏳</span><div class="stat-card-body"><span class="stat-card-value" id="totalPendientes">0</span><span class="stat-card-label">Pendientes</span></div></div>
                    <div class="stat-card"><span class="stat-card-icon">✅</span><div class="stat-card-body"><span class="stat-card-value" id="totalEnviadas">0</span><span class="stat-card-label">Enviadas</span></div></div>
                    <div class="stat-card"><span class="stat-card-icon">❌</span><div class="stat-card-body"><span class="stat-card-value" id="totalRechazadas">0</span><span class="stat-card-label">Rechazadas</span></div></div>
                </div>
                <div class="admin-dashboard-grid">
                    <div class="admin-sidebar">
                        <div class="content-card premium-card">
                            <div class="content-card-header">
                                <div class="icon-circle">📤</div>
                                <h3>Subir nueva factura</h3>
                            </div>
                            <form id="formFactura" class="upload-form">
                                <div class="form-group">
                                    <label for="cliente">Nombre del cliente</label>
                                    <div class="input-with-icon">
                                        <span class="input-icon">👤</span>
                                        <input type="text" id="cliente" placeholder="Ej: Juan Perez" required>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="telefono">WhatsApp <span class="opcional-tag">Opcional</span></label>
                                    <div class="input-with-icon">
                                        <span class="input-icon">📱</span>
                                        <input type="text" id="telefono" placeholder="Ej: 50499999999">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="archivo">Documento</label>
                                    <div class="file-upload-wrapper">
                                        <input type="file" id="archivo" accept="image/*,application/pdf" required class="file-input">
                                        <div class="file-upload-visual">
                                            <span class="file-icon">📄</span>
                                            <span class="file-text">Seleccionar o arrastrar</span>
                                        </div>
                                    </div>
                                </div>
                                <button class="button premium-btn" type="submit">
                                    <span>Subir Factura</span>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
                                </button>
                            </form>
                        </div>
                    </div>

                    <div class="admin-main">
                        <div class="filter-bar premium-card">
                            <div class="filter-pills">
                                <button class="filter-pill active" data-filter="todos">Todos</button>
                                <button class="filter-pill" data-filter="pendientes">⏳ Pendientes</button>
                                <button class="filter-pill" data-filter="enviadas">✅ Enviadas</button>
                                <button class="filter-pill" data-filter="rechazadas">❌ Rechazadas</button>
                            </div>
                            <div class="search-box">
                                <span class="search-icon">🔍</span>
                                <input type="text" id="search-cliente" placeholder="Buscar cliente...">
                            </div>
                        </div>
                        
                        <div class="content-card premium-card table-card">
                            <div class="content-card-header">
                                <div class="icon-circle icon-circle-blue">📋</div>
                                <h3>Listado de Facturas</h3>
                            </div>
                            <div class="table-responsive">
                                <table class="data-table premium-table">
                                    <thead>
                                        <tr>
                                            <th>Cliente</th>
                                            <th>WhatsApp</th>
                                            <th>Archivo</th>
                                            <th>Estado</th>
                                            <th>Fecha</th>
                                            <th id="th-acciones" class="text-right">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tablaFacturas"></tbody>
                                </table>
                                <div class="empty-state" id="empty-state" hidden>
                                    <div class="empty-icon-wrap">📂</div>
                                    <p>No hay facturas registradas</p>
                                    <span class="empty-sub">Sube una nueva factura usando el panel izquierdo.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="toast-container" id="toast-container"></div>
            </div>
        </div>
    </section>
`;

window.initFacturas = function() {
    function getAdminClientFacturas() {
        if (!window.supabase) return null;
        if (!window.pvcSharedSupabaseClient) {
            window.pvcSharedSupabaseClient = window.supabase.createClient(
                supabaseFacturasConfig.url, 
                supabaseFacturasConfig.publishableKey
            );
        }
        return window.pvcSharedSupabaseClient;
    }

    function initFacturasShell() {
        const loginForm = document.getElementById('admin-login-form');
        const loginEmail = document.getElementById('admin-login-email');
        const loginPass = document.getElementById('admin-login-password');
        const loginError = document.getElementById('admin-login-error');
        const loginSection = document.getElementById('admin-login-section');
        const appSection = document.getElementById('admin-app-section');
        const sessionInfo = document.getElementById('admin-session-info');

        function showAdminLogin(msg = '') {
            if (msg) loginError.textContent = msg;
            appSection.hidden = true;
            loginSection.hidden = false;
        }

        function showAdminApp(user) {
            loginSection.hidden = true;
            appSection.hidden = false;
            if (sessionInfo) sessionInfo.textContent = user.email || 'Admin';
            
            const tryInit = () => {
                if (window.initFacturasAdmin) {
                    window.initFacturasAdmin(getAdminClientFacturas(), user);
                } else {
                    setTimeout(tryInit, 200);
                }
            };
            tryInit();
        }

        function loadSupabase() {
            return new Promise((resolve) => {
                if (window.supabase) return resolve();
                var s = document.createElement('script');
                s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4';
                s.onload = resolve;
                s.onerror = resolve;
                document.head.appendChild(s);
            });
        }

        if (loginForm && !loginForm.dataset.bound) {
            loginForm.dataset.bound = 'true';
            loginForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                var btn = loginForm.querySelector('button[type="submit"]');
                btn.disabled = true;
                btn.textContent = 'Verificando...';
                loginError.textContent = '';
                
                await loadSupabase();
                var client = getAdminClientFacturas();
                if (!client) {
                    loginError.textContent = 'Error de conexion.';
                    btn.disabled = false;
                    btn.textContent = 'Entrar al sistema';
                    return;
                }

                client.auth.signInWithPassword({
                    email: loginEmail.value.trim(),
                    password: loginPass.value
                }).then(result => {
                    if (result.error) {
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
            });
        }

        const logoutBtn = document.getElementById('admin-logout-btn');
        if (logoutBtn && !logoutBtn.dataset.bound) {
            logoutBtn.dataset.bound = 'true';
            logoutBtn.addEventListener('click', async function() {
                var client = getAdminClientFacturas();
                if (client) await client.auth.signOut();
                showAdminLogin('Sesion cerrada.');
            });
        }

        (async function checkSession() {
            await loadSupabase();
            var client = getAdminClientFacturas();
            if (!client) { showAdminLogin(); return; }
            var result = await client.auth.getSession();
            if (result.data && result.data.session) {
                showAdminApp(result.data.session.user);
            } else {
                showAdminLogin();
            }
        })();
    }

    initFacturasShell();
};

window.initFacturasAdmin = function(supabaseClient, user) {
    if (!supabaseClient) return;

    let facturasList = [];
    const emailVendedorActual = user?.email || 'Admin';
    const isAdmin = emailVendedorActual === 'sergiosamir@pvcsolutionshn.com' || emailVendedorActual === 'Sergio Samir';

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
                let width = img.width, height = img.height;
                const MAX_SIZE = 1920;
                if (width > height && width > MAX_SIZE) { height *= MAX_SIZE / width; width = MAX_SIZE; }
                else if (height > MAX_SIZE) { width *= MAX_SIZE / height; height = MAX_SIZE; }
                canvas.width = width; canvas.height = height;
                canvas.getContext('2d').drawImage(img, 0, 0, width, height);
                canvas.toBlob((blob) => {
                    if (!blob) return resolve(file);
                    resolve(new File([blob], file.name.replace(/\\.[^/.]+$/, ".jpg"), { type: 'image/jpeg', lastModified: Date.now() }));
                }, 'image/jpeg', 0.7);
            };
            img.onerror = () => resolve(file);
            img.src = url;
        });
    }

    async function cargarFacturas() {
        try {
            const { data, error } = await supabaseClient.from('facturas').select('*').order('fecha', { ascending: false });
            if (error) throw error;
            facturasList = data || [];
            filtrar(document.querySelector('.filter-pill.active')?.dataset.filter || 'todos');
            actualizarDashboard(facturasList);
        } catch (err) {
            console.error("Error al cargar facturas:", err);
            showToast("Error cargando facturas de Supabase", "error");
        }
    }

    const formFactura = document.getElementById('formFactura');
    if (formFactura && !formFactura.dataset.bound) {
        formFactura.dataset.bound = 'true';
        formFactura.addEventListener("submit", async function (e) {
            e.preventDefault();
            const btnSubmit = e.target.querySelector('button[type="submit"]');
            const cliente = document.getElementById("cliente").value;
            const telefono = document.getElementById("telefono").value;
            const archivoInput = document.getElementById("archivo");
            
            if (!cliente || !telefono || archivoInput.files.length === 0) {
                showToast("Completa todos los campos obligatorios", "error");
                return;
            }
            btnSubmit.disabled = true;
            btnSubmit.textContent = 'Subiendo...';
            try {
                let file = await optimizarImagen(archivoInput.files[0], 2);
                btnSubmit.textContent = 'Subiendo a la nube...';
                const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${file.name.split('.').pop()}`;
                
                const { error: uploadError } = await supabaseClient.storage.from('facturas').upload(fileName, file);
                if (uploadError) throw uploadError;
                
                const { data: { publicUrl } } = supabaseClient.storage.from('facturas').getPublicUrl(fileName);
                
                const { error: insertError } = await supabaseClient.from('facturas').insert([{
                    cliente, telefono, estado: "pendientes", archivo: publicUrl
                }]);
                if (insertError) throw insertError;
                
                this.reset();
                showToast("Factura subida correctamente", "success");
                cargarFacturas();
                
                const currentSeller = vendedoresPorEmailFacturas[emailVendedorActual] || 'Vendedor';
                const msg = `*NUEVA FACTURA REGISTRADA*\\nCliente: ${cliente}\\nWhatsApp del Cliente: ${telefono}\\nVendedor: ${currentSeller}\\nEl archivo ha sido guardado en el sistema.`;
                window.open(`https://wa.me/50495033358?text=${encodeURIComponent(msg)}`, '_blank');
            } catch (err) {
                console.error(err);
                showToast("Error de conexion con Supabase", "error");
            } finally {
                btnSubmit.disabled = false;
                btnSubmit.innerHTML = '<span>Subir Factura</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>';
            }
        });
    }

    function renderFacturasTable(lista) {
        const tabla = document.getElementById("tablaFacturas");
        const emptyState = document.getElementById("empty-state");
        if (!tabla) return;
        tabla.innerHTML = "";
        if (lista.length === 0) {
            if (emptyState) emptyState.hidden = false;
            return;
        }
        if (emptyState) emptyState.hidden = true;

        lista.forEach(f => {
            const isUrl = f.archivo && f.archivo.startsWith('http');
            const archivoLink = f.archivo
                ? `<a href="${isUrl ? f.archivo : '/uploads/'+escaparHtmlFacturas(f.archivo)}" target="_blank" rel="noopener" title="Ver archivo adjunto">📎 Ver archivo</a>`
                : "Sin archivo";
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td data-label="Cliente"><strong>${escaparHtmlFacturas(f.cliente)}</strong></td>
                <td data-label="WhatsApp"><a href="https://wa.me/${escaparHtmlFacturas(f.telefono)}" target="_blank" rel="noopener">📱 ${escaparHtmlFacturas(f.telefono)}</a></td>
                <td data-label="Archivo">${archivoLink}</td>
                <td data-label="Estado"><span class="status-badge status-badge--${escaparHtmlFacturas(f.estado)}">${escaparHtmlFacturas(f.estado)}</span></td>
                <td data-label="Fecha" style="color:var(--txt-muted); font-size: 0.85em;">${f.fecha ? new Date(f.fecha).toLocaleString('es-HN') : ""}</td>
                ${isAdmin ? `<td data-label="Acciones" class="table-actions">
                    <button class="btn-action btn-action--change" onclick="window.cambiarEstado(${f.id})" title="Rotar estado">↻</button>
                    <button class="btn-action btn-action--delete" onclick="window.eliminarFactura(${f.id})" title="Eliminar factura">✖</button>
                </td>` : ''}
            `;
            tabla.appendChild(row);
        });
    }

    window.cambiarEstado = async function (id) {
        if (!isAdmin) return showToast('No tienes permisos.', 'error');
        const f = facturasList.find(fr => fr.id === id);
        if (!f) return;
        const estados = ["pendientes", "enviadas", "rechazadas"];
        const nuevoEstado = estados[(estados.indexOf(f.estado) + 1) % estados.length];
        const { error } = await supabaseClient.from('facturas').update({ estado: nuevoEstado }).eq('id', id);
        if (!error) { showToast(`Estado cambiado a: ${nuevoEstado}`, 'info'); cargarFacturas(); }
        else showToast('Error actualizando estado', 'error');
    };

    window.eliminarFactura = async function (id) {
        if (!isAdmin) return showToast('No tienes permisos.', 'error');
        if (!confirm("¿Estas seguro de eliminar esta factura?")) return;
        const { error } = await supabaseClient.from('facturas').delete().eq('id', id);
        if (!error) { showToast('Factura eliminada', 'success'); cargarFacturas(); }
        else showToast('Error eliminando factura', 'error');
    };

    function filtrar(estado) {
        document.querySelectorAll('.filter-pill').forEach(b => b.classList.toggle('active', b.dataset.filter === estado));
        const texto = document.getElementById('search-cliente')?.value.toLowerCase() || '';
        let filtradas = estado === "todos" ? facturasList : facturasList.filter(f => f.estado === estado);
        if (texto) filtradas = filtradas.filter(f => f.cliente.toLowerCase().includes(texto));
        renderFacturasTable(filtradas);
    }

    function actualizarDashboard(lista) {
        const update = (id, len) => { const el = document.getElementById(id); if (el) el.textContent = len; };
        update("totalFacturas", lista.length);
        update("totalPendientes", lista.filter(f => f.estado === "pendientes").length);
        update("totalEnviadas", lista.filter(f => f.estado === "enviadas").length);
        update("totalRechazadas", lista.filter(f => f.estado === "rechazadas").length);
    }

    document.querySelectorAll('.filter-pill').forEach(btn => {
        if (!btn.dataset.bound) {
            btn.dataset.bound = 'true';
            btn.addEventListener('click', () => filtrar(btn.dataset.filter));
        }
    });

    const searchCliente = document.getElementById('search-cliente');
    if (searchCliente && !searchCliente.dataset.bound) {
        searchCliente.dataset.bound = 'true';
        searchCliente.addEventListener('input', () => {
            filtrar(document.querySelector('.filter-pill.active')?.dataset.filter || 'todos');
        });
    }

    cargarFacturas();
};


