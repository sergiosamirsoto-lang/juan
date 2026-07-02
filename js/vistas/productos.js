/* ==========================================================================
   Vista: Productos
   --------------------------------------------------------------------------
   Tarjetas visibles del catalogo publico. Cada tarjeta usa data-* para llenar
   el modal de detalles y el mensaje de WhatsApp.
   ========================================================================== */

window.vistaProductos = `    <!-- PRODUCTOS -->
    <section id="productos" class="container section">
        <div class="section-header">
            <span class="section-eyebrow">Catalogo</span>
            <h2 class="section-title">Nuestros Productos</h2>
            <p class="section-subtitle">Materiales de primera calidad para cada etapa de tu construccion</p>
        </div>

        <!-- Grupo: laminas PVC -->
        <div class="catalog-group">
            <h3 class="catalog-group-title">
                <span class="catalog-group-icon">PVC</span> Laminas de PVC para techo
            </h3>
            <div class="products">
                <article class="product-card" data-modal
                    data-img="img/pvc/Blanco_Brillante_Liso-optimized.jpg"
                    data-badge="Tablillas PVC"
                    data-category="Laminas de techo"
                    data-title="Blanco Brillante Liso"
                    data-desc="Lamina PVC color blanco brillante, 25 cm x 5.95 m. Ideal para techos y cubiertas con apariencia limpia y moderna."
                    data-features="Medidas 25 cm x 5.95 m|Facil limpieza y mantenimiento|Resistente al agua y la humedad"
                    data-wa="Hola,%20quiero%20cotizar%20Blanco%20Brillante%20Liso">
                    <div class="product-card-top">
                        <span class="product-type">Blanco Brillante</span>
                        <img src="img/pvc/Blanco_Brillante_Liso-optimized.jpg" alt="Lamina PVC Blanco Brillante" class="product-image" loading="lazy" decoding="async">
                    </div>
                    <div class="product-card-body">
                        <h3>Blanco Brillante Liso</h3>
                        <p>Lamina PVC 25 cm x 5.95 m, perfecta para techos blancos y luminosos.</p>
                        <button class="button button-secondary open-modal-btn">Ver detalles</button>
                    </div>
                </article>

                <article class="product-card" data-modal
                    data-img="img/pvc/Blanco_Madera_Liso-optimized.jpg"
                    data-badge="Tablillas PVC"
                    data-category="Laminas de techo"
                    data-title="Blanco Madera Liso"
                    data-desc="Lamina PVC color blanco madera, 25 cm x 5.95 m. Aporta un acabado elegante con textura suave."
                    data-features="Medidas 25 cm x 5.95 m|Acabado madera suave|Resistente al sol y a la lluvia"
                    data-wa="Hola,%20quiero%20cotizar%20Blanco%20Madera%20Liso">
                    <div class="product-card-top">
                        <span class="product-type">Blanco Madera</span>
                        <img src="img/pvc/Blanco_Madera_Liso-optimized.jpg" alt="Lamina PVC Blanco Madera" class="product-image" loading="lazy" decoding="async">
                    </div>
                    <div class="product-card-body">
                        <h3>Blanco Madera Liso</h3>
                        <p>Acabado blanco con textura madera para proyectos modernos y resistentes.</p>
                        <button class="button button-secondary open-modal-btn">Ver detalles</button>
                    </div>
                </article>

                <article class="product-card" data-modal
                    data-img="img/pvc/Madera_cafe_claro_Machimbre-optimized.jpg"
                    data-badge="Tablillas PVC"
                    data-category="Laminas de techo"
                    data-title="Madera Cafe Claro Machimbre"
                    data-desc="Lamina PVC machimbre color madera cafe claro, 20 cm x 5.95 m. Ideal para un acabado calido y natural."
                    data-features="Medidas 20 cm x 5.95 m|Sistema machimbre|Color madera cafe claro"
                    data-wa="Hola,%20quiero%20cotizar%20Madera%20Cafe%20Claro%20Machimbre">
                    <div class="product-card-top">
                        <span class="product-type">Cafe Claro</span>
                        <img src="img/pvc/Madera_cafe_claro_Machimbre-optimized.jpg" alt="Lamina PVC Madera Cafe Claro Machimbre" class="product-image" loading="lazy" decoding="async">
                    </div>
                    <div class="product-card-body">
                        <h3>Madera Cafe Claro Machimbre</h3>
                        <p>Tablilla PVC con union machimbre y tono madera claro.</p>
                        <button class="button button-secondary open-modal-btn">Ver detalles</button>
                    </div>
                </article>

                <article class="product-card" data-modal
                    data-img="img/pvc/Madera_cafe_Machimbre-optimized.jpg"
                    data-badge="Tablillas PVC"
                    data-category="Laminas de techo"
                    data-title="Madera Cafe Machimbre"
                    data-desc="Lamina PVC machimbre color madera cafe, 25 cm x 5.95 m. Recomendada para cielos falsos y revestimientos."
                    data-features="Medidas 25 cm x 5.95 m|Sistema machimbre|Apariencia madera cafe"
                    data-wa="Hola,%20quiero%20cotizar%20Madera%20Cafe%20Machimbre">
                    <div class="product-card-top">
                        <span class="product-type">Cafe Machimbre</span>
                        <img src="img/pvc/Madera_cafe_Machimbre-optimized.jpg" alt="Lamina PVC Madera Cafe Machimbre" class="product-image" loading="lazy" decoding="async">
                    </div>
                    <div class="product-card-body">
                        <h3>Madera Cafe Machimbre</h3>
                        <p>Acabado madera cafe para espacios interiores con presencia y durabilidad.</p>
                        <button class="button button-secondary open-modal-btn">Ver detalles</button>
                    </div>
                </article>

                <article class="product-card" data-modal
                    data-img="img/pvc/Madera_Lisa_Caoba-optimized.jpg"
                    data-badge="Tablillas PVC"
                    data-category="Laminas de techo"
                    data-title="Madera Lisa Roja o Caoba"
                    data-desc="Lamina PVC lisa color rojo o caoba, 25 cm x 5.95 m. Acabado elegante para cielos y paredes."
                    data-features="Medidas 25 cm x 5.95 m|Acabado liso|Color rojo o caoba"
                    data-wa="Hola,%20quiero%20cotizar%20Madera%20Lisa%20Roja%20o%20Caoba">
                    <div class="product-card-top">
                        <span class="product-type">Roja / Caoba</span>
                        <img src="img/pvc/Madera_Lisa_Caoba-optimized.jpg" alt="Lamina PVC Madera Lisa Caoba" class="product-image" loading="lazy" decoding="async">
                    </div>
                    <div class="product-card-body">
                        <h3>Madera Lisa Roja o Caoba</h3>
                        <p>Tablilla lisa con acabado tipo madera para espacios de mayor calidez.</p>
                        <button class="button button-secondary open-modal-btn">Ver detalles</button>
                    </div>
                </article>

                <article class="product-card" data-modal
                    data-img="img/pvc/Madera_Roja_Machimbre-optimized.jpg"
                    data-badge="Tablillas PVC"
                    data-category="Laminas de techo"
                    data-title="Madera Roja Machimbre"
                    data-desc="Lamina PVC machimbre color madera roja, 25 cm x 5.95 m. Firme, decorativa y facil de instalar."
                    data-features="Medidas 25 cm x 5.95 m|Sistema machimbre|Color madera roja"
                    data-wa="Hola,%20quiero%20cotizar%20Madera%20Roja%20Machimbre">
                    <div class="product-card-top">
                        <span class="product-type">Roja Machimbre</span>
                        <img src="img/pvc/Madera_Roja_Machimbre-optimized.jpg" alt="Lamina PVC Madera Roja Machimbre" class="product-image" loading="lazy" decoding="async">
                    </div>
                    <div class="product-card-body">
                        <h3>Madera Roja Machimbre</h3>
                        <p>Acabado rojo madera con union machimbre para un montaje limpio.</p>
                        <button class="button button-secondary open-modal-btn">Ver detalles</button>
                    </div>
                </article>
            </div>
        </div>

        <!-- Grupo: accesorios -->
        <div class="catalog-group">
            <h3 class="catalog-group-title">
                <span class="catalog-group-icon">ACC</span> Accesorios y complementos
            </h3>
            <div class="products">
                <article class="product-card" data-modal
                    data-img="img/accesorios/Perfiles Metalicos-optimized.jpg"
                    data-badge="Accesorios"
                    data-category="Estructura"
                    data-title="Perfiles Metalicos"
                    data-desc="Perfiles metalicos para estructura y soporte en proyectos con PVC y tabla yeso."
                    data-features="Soporte para instalacion|Material resistente|Uso en cielos falsos y paredes"
                    data-wa="Hola,%20quiero%20cotizar%20Perfiles%20Metalicos">
                    <div class="product-card-top">
                        <span class="product-type">Estructura</span>
                        <img src="img/accesorios/Perfiles Metalicos-optimized.jpg" alt="Perfileria metalica para PVC" class="product-image" loading="lazy" decoding="async">
                    </div>
                    <div class="product-card-body">
                        <h3>Perfiles Metalicos</h3>
                        <p>Complemento estructural para instalaciones firmes y ordenadas.</p>
                        <button class="button button-secondary open-modal-btn">Ver detalles</button>
                    </div>
                </article>

                <article class="product-card" data-modal
                    data-img="img/accesorios/Cornisas-optimized.jpg"
                    data-badge="Accesorios"
                    data-category="Acabados"
                    data-title="Cornisas PVC"
                    data-desc="Cornisas PVC para remates limpios en cielos falsos y revestimientos."
                    data-features="Acabado decorativo|Instalacion practica|Disponible en varios estilos"
                    data-wa="Hola,%20quiero%20cotizar%20Cornisas%20PVC">
                    <div class="product-card-top">
                        <span class="product-type">Acabados</span>
                        <img src="img/accesorios/Cornisas-optimized.jpg" alt="Cornisas PVC" class="product-image" loading="lazy" decoding="async">
                    </div>
                    <div class="product-card-body">
                        <h3>Cornisas PVC</h3>
                        <p>Remates para lograr una instalacion mas limpia y profesional.</p>
                        <button class="button button-secondary open-modal-btn">Ver detalles</button>
                    </div>
                </article>

                <article class="product-card" data-modal
                    data-img="img/accesorios/Tornillos.webp"
                    data-badge="Accesorios"
                    data-category="Fijacion"
                    data-title="Tornillos especializados"
                    data-desc="Tornillos para instalacion de PVC, perfiles y complementos de construccion."
                    data-features="Fijacion resistente|Uso en perfiles y laminas|Ideal para instaladores"
                    data-wa="Hola,%20quiero%20cotizar%20Tornillos%20especializados">
                    <div class="product-card-top">
                        <span class="product-type">Fijacion</span>
                        <img src="img/accesorios/Tornillos.webp" alt="Tornillos especializados para PVC" class="product-image" loading="lazy" decoding="async">
                    </div>
                    <div class="product-card-body">
                        <h3>Tornillos especializados</h3>
                        <p>Accesorios de fijacion para completar tu instalacion con seguridad.</p>
                        <button class="button button-secondary open-modal-btn">Ver detalles</button>
                    </div>
                </article>
            </div>
        </div>
    </section>
`;
