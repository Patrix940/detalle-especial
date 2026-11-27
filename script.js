let paginaActual = 1;
const totalPaginas = 3;
const audio = document.getElementById('reproductor-audio');
const disco = document.getElementById('disco-vinilo');

// 1. Abrir el sobre inicial
function abrirRegalo() {
    document.getElementById('pantalla-inicio').classList.add('oculta');
    document.getElementById('pantalla-principal').classList.remove('oculta');
    
    // Lanza confeti al abrir
    lanzarConfeti();
    
    // Inicia música de fondo suave
    audio.src = 'assets/cancion1.mp3';
    audio.volume = 0.5;
    audio.play().then(() => {
        disco.classList.add('girando');
    }).catch(() => {
        console.log("Agrega cancion1.mp3 en la carpeta assets para que suene.");
    });
}

// 2. Cambiar entre pestañas (Libro vs Música)
function mostrarSeccion(seccion) {
    const botones = document.querySelectorAll('.btn-tab');
    botones.forEach(btn => btn.classList.remove('activo'));

    if (seccion === 'libro') {
        document.getElementById('seccion-libro').classList.remove('oculta');
        document.getElementById('seccion-musica').classList.add('oculta');
        botones[0].classList.add('activo');
    } else {
        document.getElementById('seccion-libro').classList.add('oculta');
        document.getElementById('seccion-musica').classList.remove('oculta');
        botones[1].classList.add('activo');
    }
}

// 3. Pasar páginas del libro
function cambiarPagina(direccion) {
    document.getElementById(`pag-${paginaActual}`).classList.remove('activa');
    
    paginaActual += direccion;
    if (paginaActual > totalPaginas) paginaActual = 1;
    if (paginaActual < 1) paginaActual = totalPaginas;

    document.getElementById(`pag-${paginaActual}`).classList.add('activa');
    document.getElementById('indicador-pagina').innerText = `${paginaActual} / ${totalPaginas}`;
    lanzarConfeti();
}

// 4. Reproducir canciones dedicadas
function reproducirCancion(ruta, titulo, dedicatoria) {
    audio.src = ruta;
    audio.play();
    disco.classList.add('girando');
    document.getElementById('titulo-cancion').innerText = titulo;
    document.getElementById('dedicatoria-cancion').innerText = dedicatoria;
    lanzarConfeti();
}

function pausarMusica() {
    audio.pause();
    disco.classList.remove('girando');
}

// 5. Easter Eggs al tocar a los personajes
function lanzarMagia(mensaje) {
    lanzarConfeti();
    const toast = document.getElementById('toast-mensaje');
    toast.innerText = mensaje;
    toast.classList.remove('oculta');
    
    setTimeout(() => {
        toast.classList.add('oculta');
    }, 3000);
}

// Efecto visual de lluvia de colores
function lanzarConfeti() {
    confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#ff4d6d', '#ffb3c6', '#a2d2ff', '#ffafcc']
    });
}