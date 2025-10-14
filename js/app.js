// ============================================
// VARIABLES GLOBALES
// ============================================
// Aquí guardamos todas las canciones que trae el JSON
var canciones = [];

// Índice que controla cuál canción estamos reproduciendo
// Comienza en 0 (la primera canción)
var indiceActual = 0;

// Variable para controlar si está reproduciéndose o pausado
var estaReproduciendo = false;

// Variable para controlar el volumen
var volumenActual = 0.7;

// Creamos el elemento de audio que será nuestro reproductor
var audio = new Audio();


// ============================================
// FUNCIÓN PRINCIPAL - Se ejecuta al cargar
// ============================================
// Este evento espera a que todo el HTML esté cargado
document.addEventListener("DOMContentLoaded", function() {
    
    // Traemos el JSON con fetch (igual que en tu proyecto de personajes)
    fetch("canciones.json")
    
    // Convertimos el archivo de string a objetos JavaScript (igual que en personajes.json)
    .then(function(response) {
        return response.json();
    })
    
    // Aquí trabajamos con los datos
    .then(function(data) {
        
        // Guardamos todas las canciones en nuestro array
        canciones = data;
        
        // Mostramos la primera canción en la interfaz
        mostrarCancion(indiceActual);
        
        // Llenamos la lista de canciones (como la tabla de personajes)
        llenarPlaylist();
    })
    
    // Si hay error, lo mostramos en la consola
    .catch(function(error) {
        console.log("Error al cargar las canciones: ", error);
    });
    
    // Inicializamos todos los botones y eventos
    inicializarBotones();
});


// ============================================
// FUNCIÓN: Mostrar una canción en la interfaz
// ============================================
// Esta función recibe un índice y actualiza toda la información
function mostrarCancion(indice) {
    
    // Guardamos la canción actual en una variable
    var cancionActual = canciones[indice];
    
    // Actualizamos el título de la canción en la interfaz
    document.querySelector(".song-title").innerHTML = cancionActual.nombre;
    
    // Actualizamos el nombre del artista
    document.querySelector(".artist").innerHTML = cancionActual.artista;
    
    // Actualizamos la portada del álbum
    document.querySelector(".album-image").src = cancionActual.portada;
    
    // Actualizamos la duración total
    document.querySelector(".total-time").innerHTML = cancionActual.duración;
    
    // Configuramos el audio con la ruta del archivo MP3
    audio.src = cancionActual.cancion;
    
    // Establecemos el volumen del audio
    audio.volume = volumenActual;
    
    // IMPORTANTE: Actualizamos la clase "active" en la playlist
    // Primero quitamos la clase "active" de todos los items
    var todosLosItems = document.querySelectorAll(".song-item");
    todosLosItems.forEach(function(item) {
        item.classList.remove("active");
    });
    
    // Luego agregamos la clase "active" solo al item actual
    if (todosLosItems[indice]) {
        todosLosItems[indice].classList.add("active");
    }
}


// ============================================
// FUNCIÓN: Llenar la lista de canciones
// ============================================
// Esta función es como mostrarTabla() de tu proyecto de personajes
function llenarPlaylist() {
    
    // Obtenemos el contenedor donde irán las canciones
    var contenedorLista = document.querySelector(".songs-list");
    
    // Vaciamos la lista (por si había algo antes)
    contenedorLista.innerHTML = "";
    
    // Recorremos cada canción del array (como el forEach de personajes)
    canciones.forEach(function(cancion, index) {
        
        // Creamos un div para cada canción (como creaban tr en personajes)
        var itemCancion = document.createElement("div");
        itemCancion.className = "song-item";
        
        // Si esta es la canción actual, le agregamos la clase "active"
        if (index === indiceActual) {
            itemCancion.className = "song-item active";
        }
        
        // Agregamos el contenido HTML de cada canción
        itemCancion.innerHTML = 
            '<div class="song-number">' + (index + 1) + '</div>' +
            '<img src="' + cancion.portada + '" alt="' + cancion.nombre + '" class="song-thumb">' +
            '<div class="song-info">' +
                '<div class="song-name">' + cancion.nombre + '</div>' +
                '<div class="song-artist">' + cancion.artista + ' • ' + cancion.duración + '</div>' +
            '</div>' +
            '<div class="now-playing-indicator">▶</div>';
        
        // IMPORTANTE: Agregamos un evento click a cada canción
        // Cuando haces click, cambia la canción actual y la reproduce
        itemCancion.addEventListener("click", function() {
            // Cambiamos el índice actual
            indiceActual = index;
            
            // Actualizamos la interfaz
            mostrarCancion(indiceActual);
            
            // Y reproducimos la canción
            reproducir();
        });
        
        // Agregamos el item a la lista
        contenedorLista.appendChild(itemCancion);
    });
    
    // Actualizamos el contador de canciones
    document.querySelector(".songs-count").innerHTML = canciones.length + " songs";
}


// ============================================
// FUNCIÓN: Reproducir o pausar
// ============================================
// Esta función controla si la canción está sonando o pausada
function reproducir() {
    
    // Si está reproduciéndose, la pausamos
    if (estaReproduciendo) {
        audio.pause();
        estaReproduciendo = false;
        // Cambiamos el icono del botón a play
        document.querySelector(".play-btn i").className = "bi bi-play-fill";
    } 
    // Si está pausada, la reproducimos
    else {
        audio.play();
        estaReproduciendo = true;
        // Cambiamos el icono del botón a pause
        document.querySelector(".play-btn i").className = "bi bi-pause-fill";
    }
}


// ============================================
// FUNCIÓN: Canción anterior
// ============================================
// Esta función va a la canción anterior (como el botón prev del proyecto de personajes)
function cancionAnterior() {
    
    // Si estamos en la primera canción (índice 0)
    if (indiceActual === 0) {
        // Volvemos a la última canción
        indiceActual = canciones.length - 1;
    } 
    // Si no estamos al inicio
    else {
        // Restamos 1 al índice
        indiceActual = indiceActual - 1;
    }
    
    // Mostramos la nueva canción
    mostrarCancion(indiceActual);
    
    // Y la reproducimos
    reproducir();
}


// ============================================
// FUNCIÓN: Canción siguiente
// ============================================
// Esta función va a la canción siguiente (como el botón next del proyecto de personajes)
function cancionSiguiente() {
    
    // Si estamos en la última canción
    if (indiceActual === canciones.length - 1) {
        // Volvemos a la primera
        indiceActual = 0;
    } 
    // Si no estamos al final
    else {
        // Sumamos 1 al índice
        indiceActual = indiceActual + 1;
    }
    
    // Mostramos la nueva canción
    mostrarCancion(indiceActual);
    
    // Y la reproducimos
    reproducir();
}


// ============================================
// FUNCIÓN: Cambiar el progreso de la canción
// ============================================
// Esta función permite hacer click en la barra de progreso para ir a otra parte
function cambiarProgreso(evento) {
    
    // Obtenemos el contenedor de la barra de progreso
    var contenedor = evento.currentTarget;
    
    // Obtenemos la posición del contenedor en la pantalla
    var rect = contenedor.getBoundingClientRect();
    
    // Calculamos dónde hizo click el usuario (0 a 1)
    var posicion = (evento.clientX - rect.left) / rect.width;
    
    // Si la canción tiene duración
    if (audio.duration) {
        // Cambiamos el tiempo actual de la canción
        audio.currentTime = posicion * audio.duration;
    }
}


// ============================================
// FUNCIÓN: Actualizar la barra de progreso
// ============================================
// Esta función se ejecuta constantemente mientras suena la canción
function actualizarProgreso() {
    
    // Si la canción tiene duración
    if (audio.duration) {
        
        // Calculamos el porcentaje de la canción que ya se reprodujo
        var porcentaje = (audio.currentTime / audio.duration) * 100;
        
        // Actualizamos el ancho de la barra de progreso
        document.querySelector(".progress-bar").style.width = porcentaje + "%";
        
        // Calculamos los minutos actuales
        var minutos = Math.floor(audio.currentTime / 60);
        
        // Calculamos los segundos actuales
        var segundos = Math.floor(audio.currentTime % 60);
        
        // Agregamos un 0 si los segundos son menores a 10 (para que se vea "1:05" en lugar de "1:5")
        var segundosFormato = segundos < 10 ? "0" + segundos : segundos;
        
        // Actualizamos el tiempo actual mostrado
        document.querySelector(".current-time").innerHTML = minutos + ":" + segundosFormato;
    }
}


// ============================================
// FUNCIÓN: Cambiar el volumen
// ============================================
// Esta función permite hacer click en la barra de volumen
function cambiarVolumen(evento) {
    
    // Obtenemos la barra de volumen
    var slider = evento.currentTarget;
    
    // Obtenemos la posición de la barra
    var rect = slider.getBoundingClientRect();
    
    // Calculamos dónde hizo click (0 a 1)
    var posicion = (evento.clientX - rect.left) / rect.width;
    
    // Nos aseguramos que la posición esté entre 0 y 1
    volumenActual = Math.max(0, Math.min(1, posicion));
    
    // Cambiamos el volumen del audio
    audio.volume = volumenActual;
    
    // Actualizamos el ancho de la barra de volumen
    document.querySelector(".volume-level").style.width = (volumenActual * 100) + "%";
}


// ============================================
// FUNCIÓN: Inicializar todos los botones
// ============================================
// Esta función conecta todos los botones con sus funciones
function inicializarBotones() {
    
    // Botón de reproducir/pausar de la vista principal
    var botonePlay = document.querySelectorAll(".play-btn");
    botonePlay.forEach(function(boton) {
        boton.addEventListener("click", reproducir);
    });
    
    // Botón de canción anterior (hay dos vistas)
    var botonesAnterior = document.querySelectorAll(".prev-btn");
    botonesAnterior.forEach(function(boton) {
        boton.addEventListener("click", cancionAnterior);
    });
    
    // Botón de canción siguiente (hay dos vistas)
    var botonesSiguiente = document.querySelectorAll(".next-btn");
    botonesSiguiente.forEach(function(boton) {
        boton.addEventListener("click", cancionSiguiente);
    });
    
    // Barra de progreso - cuando haces click, cambia el tiempo (hay dos vistas)
    var barrasProgreso = document.querySelectorAll(".progress-container");
    barrasProgreso.forEach(function(barra) {
        barra.addEventListener("click", cambiarProgreso);
    });
    
    // Evento que se dispara mientras la canción se reproduce
    audio.addEventListener("timeupdate", actualizarProgreso);
    
    // Cuando termina la canción, reproducimos la siguiente
    audio.addEventListener("ended", cancionSiguiente);
    
    // Barra de volumen (hay dos vistas)
    var barrasVolumen = document.querySelectorAll(".volume-slider");
    barrasVolumen.forEach(function(barra) {
        barra.addEventListener("click", cambiarVolumen);
    });
}