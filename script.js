// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    
    const formulario = document.getElementById('formularioContacto');
    const contenedorAlerta = document.getElementById('mensajeAlerta');

    // Escuchar el evento de envío del formulario
    formulario.addEventListener('submit', (evento) => {
        // Evitar que la página se refresque
        evento.preventDefault();

        // Obtener los valores ingresados por el usuario
        const nombre = document.getElementById('nombre').value;
        const consulta = document.getElementById('consulta').options[document.getElementById('consulta').selectedIndex].text;

        // Crear una alerta de éxito dinámicamente con estilos de Bootstrap
        contenedorAlerta.innerHTML = `
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                <strong>¡Solicitud enviada con éxito, ${nombre}!</strong><br>
                Hemos registrado tu interés en el área de <em>"${consulta}"</em>. Un ingeniero te contactará en un plazo máximo de 24 horas laborables.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;

        // Limpiar los campos del formulario tras el envío masivo simulado
        formulario.reset();
    });
});
