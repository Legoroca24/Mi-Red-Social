//Contenido de la sección de inicio
const contenidoInicio = `
    <h2>Publicaciones</h2>
    <div class="post">
        <h4>Master chief</h4>
        <h5>Nuevo look para verano</h5>
        <p><img src="https://imgs.search.brave.com/L9DI-dvWYfS6CoKKHpsut_Lau5a91ku4_ctPEEBmy4s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmt5/bS1jZG4uY29tL2Vu/dHJpZXMvaWNvbnMv/bWVkaXVtLzAwMC8w/NDAvNTIxLzg2NzUz/MDkuanBn" alt="Chief en playa" class="post-image"></p>
        <h5>Comentarios (99)</h5>
    </div>
    <div class="post">
        <h4>LEGO LATAM</h4>
        <h5>Gringos by like</h5>
        <p><img src="https://imgs.search.brave.com/v6-dNWL5hTbiKZBlcC_qu0B6x3zYtHRGryQap5U7CVE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnJl/ZGQuaXQvZTl3ZDVo/bTJzODNlMS5qcGVn" alt="Meme LEGO" class="post-image"></p>
        <h5>Comentarios (44)</h5>
    </div>
    <div class="post">
        <h4>Maria del Jesus Perez del Sagrado Corazon</h4>
        <h5>Con. toda. la. actitud. feliz. inicio. de. semana</h5>
        <p><img src="https://imgs.search.brave.com/D-zMJ4WrXFhzWmkgwEzhZZ_MQLW0ZfOxlrIqXEYO_tQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pMC53/cC5jb20vaGlwZXJ0/ZXh0dWFsLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAxNC8w/Mi9Mb3MtNS1tZW1l/cy1tJUMzJUExcy0l/QzMlQTlwaWNvcy1x/dWUtbm9zLWhhLWRl/amFkby1NJUMzJUE5/eGljby0yLTgwMHg0/MDkuanBnP3Jlc2l6/ZT03ODAsMzk5JnF1/YWxpdHk9NzAmc3Ry/aXA9YWxsJnNzbD0x" alt="Meme Tía" class="post-image"></p>
        <h5>Comentarios (8)</h5>
    </div>
`;

//Función principal para cambiar el contenido del feed
function mostrarContenido(tipo) {
    const feedPrincipal = document.getElementById('contenido-principal');
    let contenidoHTML = '';

    switch (tipo) {
        case 'inicio':
            contenidoHTML = contenidoInicio; 
            break;
        case 'perfil':
            contenidoHTML = '<h2>Mi Perfil</h2><p>Estudiante de la FDI</p><p>Rodrigo Criollo</p><p>rodrocriollo@gmail.com</p>';
            break;
        case 'perfil-wicho':
            //Contenido del perfil
            contenidoHTML = `
                <h2>Perfil de Wicho Ortega</h2>
                <p>Amigo desde hace 5 años.</p>
                <img src="https://tse3.mm.bing.net/th/id/OIP.BeH0R6gugGx0qqmeK3Bk1wHaIJ?rs=1&pid=ImgDetMain&o=7&rm=3"  alt="Foto de Perfil de Wicho" class="friend-avatar" style="width: 150px; height: 150px;">
                <p><strong>Última Publicación:</strong></p>
                <div class="post">
                    <h4>Wicho Ortega</h4>
                    <h5>¡Vacaciones merecidas! </h5>
                    <p>Me gusta jugar yirs</p>
                    <h5>Comentarios (12)</h5>
                </div>
            `;
            break;
        case 'mensajes':
            contenidoHTML = '<h2>Mensajes</h2><p>0 mensajes recientes.</p>';
            break;
        case 'solicitudes':
            contenidoHTML = '<h2>Solicitudes</h2><p>Solicitudes de amistad pendientes.</p>';
            break;
        case 'notificaciones':
            contenidoHTML = '<h2>Notificaciones</h2><p>Tienes 5 notificaciones nuevas.</p>';
            break;
        case 'configuracion':
            contenidoHTML = '<h2>Configuración</h2><p>Opciones de configuración de la cuenta.</p><ul><li>Cambiar nombre</li><li>Cambiar correo</li><li>Cambiar perfil</li><li>Cerrar sesion</li></ul>';
            break;
        default:
            contenidoHTML = '<h2>Contenido no encontrado</h2>';
            break;
    }
    feedPrincipal.innerHTML = contenidoHTML;
}

//Función para mostrar/ocultar la ventana de chat
function toggleChat() {
    const chatWindow = document.getElementById('chat-window');
    //Si está oculto, lo muestra. Si está visible, lo oculta.
    if (chatWindow.style.display === 'none' || chatWindow.style.display === '') {
        chatWindow.style.display = 'flex'; //Usamos flex para la estructura interna del chat
    } else {
        chatWindow.style.display = 'none';
    }
}

//Ejecutar la función de inicio al cargar la página para mostrar el contenido inicial
window.onload = () => {
    mostrarContenido('inicio');
};