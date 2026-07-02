window.vistaContacto = `    <!-- CONTACTO -->
    <section id="contacto" class="container section contact-section">
        <div class="contact-info">
            <span class="section-eyebrow">Estamos para ayudarte</span>
            <h2>Contáctanos</h2>
            <p>¿Tienes dudas sobre productos, instalación o tiempos de entrega? Nuestro equipo está listo para darte una solución rápida y personalizada.</p>
            <div class="contact-details">
                <a href="tel:+50494078458" class="contact-detail-item">
                    <span class="contact-detail-icon">📞</span>
                    <div>
                        <strong>Teléfono</strong>
                        <span>+504 9407-8458</span>
                    </div>
                </a>
                <a href="mailto:PVC+Solutionshn@spdt.store" class="contact-detail-item">
                    <span class="contact-detail-icon">✉️</span>
                    <div>
                        <strong>Correo</strong>
                        <span>PVC+Solutionshn@spdt.store</span>
                    </div>
                </a>
                <a href="https://maps.app.goo.gl/zF1D1aYVB2L5DvAF7" target="_blank" rel="noopener noreferrer" class="contact-detail-item">
                    <span class="contact-detail-icon">📍</span>
                    <div>
                        <strong>Dirección</strong>
                        <span>Residencial Costa de Sol Etapa IV, Honduras</span>
                    </div>
                </a>
            </div>
        </div>
        <div class="contact-form-wrapper">
            <form id="formulario-whatsapp" class="contact-form" novalidate>
                <h3>Envíanos un mensaje</h3>
                <div class="form-group">
                    <label for="name">Nombre completo</label>
                    <input type="text" id="name" name="name" required minlength="3" placeholder="Tu nombre completo...">
                    <span class="field-error" id="name-error" aria-live="polite"></span>
                </div>
                <div class="form-group">
                    <label for="email">Correo electrónico</label>
                    <input type="email" id="email" name="email" required placeholder="tu@correo.com">
                    <span class="field-error" id="email-error" aria-live="polite"></span>
                </div>
                <div class="form-group">
                    <label for="message">Mensaje</label>
                    <textarea id="message" name="message" rows="4" required minlength="10" placeholder="¿En qué podemos ayudarte?"></textarea>
                    <span class="field-error" id="message-error" aria-live="polite"></span>
                </div>
                <button type="submit" class="button button-whatsapp">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.857L.057 23.943l6.224-1.463A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.7.87.934-3.607-.235-.371A9.818 9.818 0 1112 21.818z"/>
                    </svg>
                    Enviar por WhatsApp
                </button>
            </form>
        </div>
    </section>
`;

