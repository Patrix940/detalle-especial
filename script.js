const LINK_CANVA = "https://walrus-kjd9v1.my.canva.site/";

const audio = document.getElementById("reproductor-audio");

function abrirSobreCanva() {
    lanzarConfeti();

    audio.src = "assets/cancion1.mp3";
    audio.volume = 0.5;
    audio.play().catch(() => {
        console.log("No se pudo reproducir cancion1.mp3");
    });

    // Espera 700 ms para que se vea el confeti y empiece la música antes de redirigir
    setTimeout(() => {
        window.location.href = LINK_CANVA;
    }, 700);
}

function lanzarMagia(mensaje) {
    lanzarConfeti();
    const toast = document.getElementById("toast-mensaje");
    toast.innerText = mensaje;
    toast.classList.remove("oculta");

    setTimeout(() => {
        toast.classList.add("oculta");
    }, 3000);
}

function lanzarConfeti() {
    confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.7 },
        colors: ["#ff4d6d", "#ffb3c6", "#a2d2ff", "#ffafcc"]
    });
}
