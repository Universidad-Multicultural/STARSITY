const CLAVE_INFO_ACADEMICA = "starsity_info_academica";
const CLAVE_INICIALIZACION_INFO = "starsity_info_academica_inicializada";

const PUBLICACIONES_INICIALES_STARSITY = [
    {
        titulo: "Aviso: cierre de docencia y exámenes finales · Período 2026-20",
        texto: "El cierre de docencia está programado del 30 de noviembre al 6 de diciembre de 2026. El período de exámenes finales será del 7 al 20 de diciembre. Consulta el arte del aviso y organiza tus actividades académicas.",
        imagen: "recursos/noticia-aviso-cierre-periodo-starsity.png",
        fecha: "1/12/2026"
    },
    {
        titulo: "Calendario académico · Período 2027-10",
        texto: "Consulta las fechas del próximo período: inicio de docencia del 18 al 24 de enero; segunda etapa de admisión y transferencia del 22 al 25 de enero; primeras pruebas parciales entre el 22 de febrero y el 7 de marzo; exámenes finales del 10 al 16 de mayo y publicación de calificaciones del 17 al 23 de mayo de 2027.",
        imagen: "recursos/noticia-calendario-academico-starsity.png",
        fecha: "1/12/2026"
    }
];

try {
    const guardadas = JSON.parse(localStorage.getItem(CLAVE_INFO_ACADEMICA) || "[]");
    const yaInicializadas = localStorage.getItem(CLAVE_INICIALIZACION_INFO) === "true";

    if (!yaInicializadas) {
        if (!Array.isArray(guardadas) || guardadas.length === 0) {
            localStorage.setItem(CLAVE_INFO_ACADEMICA, JSON.stringify(PUBLICACIONES_INICIALES_STARSITY));
        }
        localStorage.setItem(CLAVE_INICIALIZACION_INFO, "true");
    }
} catch {
    // La página de inicio aún puede mostrar los avisos iniciales sin almacenamiento local.
}

document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.noticia-flip-trigger');
    if (!trigger) return;

    const card = trigger.closest('.noticia-flip');
    if (!card) return;

    const isFlipped = card.classList.toggle('is-flipped');
    const front = card.querySelector('.noticia-flip-front');
    const back = card.querySelector('.noticia-flip-back');

    front.setAttribute('aria-hidden', String(isFlipped));
    back.setAttribute('aria-hidden', String(!isFlipped));
    front.inert = isFlipped;
    back.inert = !isFlipped;

    card.querySelectorAll('.noticia-flip-trigger').forEach((button) => {
        button.setAttribute('aria-expanded', String(isFlipped));
    });

    const nextButton = isFlipped
        ? back.querySelector('.noticia-flip-trigger')
        : front.querySelector('.noticia-flip-trigger');
    nextButton?.focus({ preventScroll: true });
});


