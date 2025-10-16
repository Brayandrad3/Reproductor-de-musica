// Selección de elementos principales del reproductor
const caratula = document.querySelector(".imagen");
const titulo = document.querySelector(".titulo");
const tiempo = document.querySelector(".duracion");
const reproductor = document.querySelector("#reproductor");

// Botones de control
const Btnsiguiente = document.querySelector("#next");
const Btnanterior = document.querySelector("#back");
const Btnplay = document.querySelector("#circulo");

let canciones = []; // Array donde se guardan las canciones
let indice = 0;    // Índice de la canción actual

// Cargar las canciones desde el JSON al iniciar la página
document.addEventListener("DOMContentLoaded", () => {
    fetch("canciones.json")
        .then(response => response.json())
        .then(data => {
            canciones = data;
            mostrarCanciones(indice); // Mostrar primera canción
        })
        .catch(error => {
            console.error("Error al cargar el JSON:", error)
        })
});

// Función para mostrar la canción según el índice
function mostrarCanciones(indice) {
    const cancion = canciones[indice];

    caratula.innerHTML = `<img src=${cancion.portada} alt=${cancion.nombre}>`;

    titulo.innerHTML = `<h2>${cancion.nombre}</h2><p>${cancion.artista}</p>`;

    tiempo.innerHTML = `<p>0:00</p><p>${cancion.duracion}</p>`;

    reproductor.src = cancion.cancion;
}

// Control de botón siguiente
Btnsiguiente.addEventListener('click', () => {
    indice = (indice === canciones.length - 1) ? 0 : indice + 1;
    mostrarCanciones(indice);
    reproducir();
});

// Control de botón anterior
Btnanterior.addEventListener('click', () => {
    indice = (indice === 0) ? canciones.length - 1 : indice - 1;
    mostrarCanciones(indice);
    reproducir();
});

// Control de botón play/pausa
Btnplay.addEventListener("click", () => {
    if (reproductor.paused) {
        reproducir();
    } else {
        pausar();
    }
});

// Funciones de reproducción y pausa
function reproducir() {
    reproductor.play();
    Btnplay.innerHTML = `<i class="bi bi-pause-fill"></i>`;
}

function pausar() {
    reproductor.pause();
    Btnplay.innerHTML = `<i class="bi bi-caret-right-fill">`;
}

// Botón de la biblioteca de canciones
const btnLibrary = document.querySelector("#libreria");
const listaContainer = document.querySelector(".lista-canciones");
const elementosMusica = [
    document.querySelector(".imagen"),
    document.querySelector(".cancion"),
    document.querySelector(".botones")
];

// Mostrar lista de canciones al hacer clic en biblioteca
btnLibrary.addEventListener("click", () => {
    // Ocultar los elementos del reproductor
    elementosMusica.forEach(el => el.style.display = "none");

    // Mostrar contenedor de lista
    listaContainer.style.display = "block";
    listaContainer.innerHTML = "";

    // Crear elementos de cada canción
    canciones.forEach((cancion, i) => {
        const item = document.createElement("div");
        item.classList.add("item-cancion");

        item.innerHTML = `
            <div class="info">
                <span class="titulo">${cancion.nombre}</span>
                <span class="artista">${cancion.artista}</span>
            </div>
            <span class="duracion">${cancion.duracion}</span>
        `;

        listaContainer.appendChild(item);

        // Reproducir canción al hacer clic en la lista
        item.addEventListener("click", () => {
            indice = i;
            mostrarCanciones(indice);
            reproducir();

            // Volver a mostrar el reproductor
            elementosMusica.forEach(el => el.style.display = "flex");
            listaContainer.style.display = "none";
        });
    });
});

// Botón Home para volver al reproductor
const btnHome = document.querySelector("#home");
btnHome.addEventListener("click", () => {
    elementosMusica.forEach(el => el.style.display = "flex");
    listaContainer.style.display = "none";
});

// Barra de progreso del audio
const audio = document.getElementById("reproductor");
const barra = document.getElementById("barra-progreso");
const tiempoActual = document.getElementById("tiempo-actual");
const tiempoTotal = document.getElementById("tiempo-total");

// Actualizar duración total al cargar el audio
audio.addEventListener("loadedmetadata", () => {
    barra.max = audio.duration;
    tiempoTotal.textContent = formatearTiempo(audio.duration);
});

// Actualizar barra y tiempo actual mientras se reproduce
audio.addEventListener("timeupdate", () => {
    barra.value = audio.currentTime;
    tiempoActual.textContent = formatearTiempo(audio.currentTime);
});

// Cambiar posición de reproducción al mover la barra
barra.addEventListener("input", () => {
    audio.currentTime = barra.value;
});

// Función para formatear segundos a mm:ss
function formatearTiempo(segundos) {
    const min = Math.floor(segundos / 60);
    const seg = Math.floor(segundos % 60);
    return `${min}:${seg < 10 ? "0" + seg : seg}`;
}


// Pasar a la siguiente canción cuando termine
reproductor.addEventListener("ended", () => {
    indice = (indice === canciones.length - 1) ? 0 : indice + 1;
    mostrarCanciones(indice);
    reproducir();
});

//Actualiza el tiempo en la sección .duracion
audio.addEventListener("timeupdate", () => {
    barra.value = audio.currentTime;
    tiempoActual.textContent = formatearTiempo(audio.currentTime);
    
    // AGREGAR esta línea para actualizar también en .duracion
    const duracionElement = document.querySelector(".duracion p:first-child");
    if (duracionElement) {
        duracionElement.textContent = formatearTiempo(audio.currentTime);
    }
});