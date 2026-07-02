function inicializarFormularioContacto() {
    const formWhatsApp = document.getElementById('formulario-whatsapp');
    if (!formWhatsApp) return;

    formWhatsApp.addEventListener('submit', (e) => {
        e.preventDefault();
        const campos = [
            { id: 'name', mensaje: 'Escribe tu nombre completo.' },
            { id: 'email', mensaje: 'Escribe un correo válido.' },
            { id: 'message', mensaje: 'Escribe un mensaje de al menos 10 caracteres.' }
        ];
        let valido = true;

        campos.forEach(({ id, mensaje }) => {
            const campo = document.getElementById(id);
            const error = document.getElementById(`${id}-error`);
            const campoValido = campo.checkValidity();
            campo.classList.toggle('input-error', !campoValido);
            if (error) error.textContent = campoValido ? '' : mensaje;
            if (!campoValido) valido = false;
        });

        if (!valido) return;

        const nombre = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const msj = document.getElementById('message').value.trim();
        const texto = `Hola, soy ${nombre}. Mi correo es ${email}. ${msj}`;
        window.open(`https://wa.me/50494078458?text=${encodeURIComponent(texto)}`, '_blank');
    });
}
