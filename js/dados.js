// Variables globales
let jugadores = []; 
let jugadorActual = 0; 
let puntosTurno = 0; 
let juegoIniciado = false; 

//  FUNCIÓN PARA EMPEZAR EL JUEGO
 
function iniciarJuego() {
    console.log("Función iniciarJuego ejecutada");
    
    //trim() quita los espacios al principio y final
    const nombre1 = document.getElementById('jugador1').value.trim();
    const nombre2 = document.getElementById('jugador2').value.trim();
    
    console.log("Nombres obtenidos:", nombre1, nombre2);
    
    // verifico que hayan puesto los dos nombres
    if (nombre1 === "" || nombre2 === "") {
        alert("Por favor, ingresá los nombres de ambos jugadores");
        return; 
    }
    
    // creo la lista de jugadores con 0 puntos cada uno
    jugadores = [
        { nombre: nombre1, puntos: 0 }, 
        { nombre: nombre2, puntos: 0 } 
    ];
    
    console.log("Jugadores creados:", jugadores);
    
    // reseteo todo para empezar de cero
    jugadorActual = 0;   
    puntosTurno = 0; 
    juegoIniciado = true;
    
    console.log("Estado del juego:", { jugadorActual, puntosTurno, juegoIniciado });
    
    // cambio de pantalla (de inicio a juego)
    document.getElementById('pantallaInicio').style.display = 'none';
    document.getElementById('pantallaJuego').style.display = 'block';
    
    console.log("Pantalla cambiada");
    
    actualizarInterfaz();
    
    mostrarMensaje(`${jugadores[0].nombre} comienza el juego`, 'info');
    
    console.log("Juego iniciado correctamente");
}

// MOSTRAR EN PANTALLA
  
function actualizarInterfaz() {
    console.log("Actualizando interfaz...");
    
    // actualizo el nombre de quién está jugando
    const jugadorActualElement = document.getElementById('jugadorActual');
    if (jugadorActualElement) {
        jugadorActualElement.textContent = jugadores[jugadorActual].nombre;
        console.log("Jugador actual actualizado:", jugadores[jugadorActual].nombre);
    } else {
        console.error("No se encontró el elemento jugadorActual");
    }
    
    // actualizo los puntos del turno
    const puntosTurnoElement = document.getElementById('puntosTurno');
    if (puntosTurnoElement) {
        puntosTurnoElement.textContent = puntosTurno;
        console.log("Puntos del turno actualizados:", puntosTurno);
    } else {
        console.error("No se encontró el elemento puntosTurno");
    }
    
    // actualizo los nombres y puntos de ambos jugadores
    const nombreJugador1Element = document.getElementById('nombreJugador1');
    const puntosJugador1Element = document.getElementById('puntosJugador1');
    const nombreJugador2Element = document.getElementById('nombreJugador2');
    const puntosJugador2Element = document.getElementById('puntosJugador2');
    
    if (nombreJugador1Element && puntosJugador1Element) {
        nombreJugador1Element.textContent = jugadores[0].nombre;
        puntosJugador1Element.textContent = jugadores[0].puntos;
        console.log("Jugador 1 actualizado:", jugadores[0]);
    } else {
        console.error("No se encontraron elementos del jugador 1");
    }
    
    if (nombreJugador2Element && puntosJugador2Element) {
        nombreJugador2Element.textContent = jugadores[1].nombre;
        puntosJugador2Element.textContent = jugadores[1].puntos;
        console.log("Jugador 2 actualizado:", jugadores[1]);
    } else {
        console.error("No se encontraron elementos del jugador 2");
    }
    
    // marco visualmente quién está jugando
    resaltarJugadorActual();
    
    console.log("Interfaz actualizada");
}

function resaltarJugadorActual() {
    // busco todos los elementos de puntuación
    const elementosPuntuacion = document.querySelectorAll('.puntuacion-jugador');
    
    // recorro cada elemento
    elementosPuntuacion.forEach((elemento, index) => {
        if (index === jugadorActual) {
            elemento.classList.add('activo');
        } else {
            elemento.classList.remove('activo');
        }
    });
}

// mensajes en pantalla 
function mostrarMensaje(mensaje, tipo) {
    const elementoMensaje = document.getElementById('mensaje');
    elementoMensaje.textContent = mensaje;
    elementoMensaje.className = `mensaje ${tipo}`;
}

//   DINAMICA DEL JUEGO - TIRAR DADOS

function lanzarDados() {
    
    if (!juegoIniciado) return;
    
    // genero dos números aleatorios del 1 al 6
    const dado1 = Math.floor(Math.random() * 6) + 1;
    const dado2 = Math.floor(Math.random() * 6) + 1;
    
    // muestro los números en los dados en pantalla
    document.getElementById('dado1').querySelector('.cara-dado').textContent = dado1;
    document.getElementById('dado2').querySelector('.cara-dado').textContent = dado2;
    
    // animación 
    const dados = document.querySelectorAll('.dado');
    dados.forEach(dado => {
        dado.classList.add('lanzando');
        setTimeout(() => {
            dado.classList.remove('lanzando');
        }, 600);
    });
    
    calcularPuntos(dado1, dado2);
}

// calculo los puntos
function calcularPuntos(dado1, dado2) {
    
    if (dado1 === 1 && dado2 === 1) {
        jugadores[jugadorActual].puntos = 0;
        puntosTurno = 0;
        mostrarMensaje(`¡Doble 1! ${jugadores[jugadorActual].nombre} perdió todos sus puntos`, 'peligro');
        cambiarTurno();
    }
    else if (dado1 === 1 || dado2 === 1) {
        puntosTurno = 0;
        mostrarMensaje(`¡Saliste 1! Perdiste los puntos del turno`, 'peligro');
        cambiarTurno();
    }
    else {
        // sumo los valores de ambos dados al turno actual
        const puntosGanados = dado1 + dado2;
        puntosTurno += puntosGanados;
        
        mostrarMensaje(`+${puntosGanados} puntos (Total del turno: ${puntosTurno})`, 'info');
        
        actualizarInterfaz();
    }
}

//TURNOS - CAMBIAR JUGADOR

// cambio al siguiente jugador
function cambiarTurno() {
    jugadorActual = jugadorActual === 0 ? 1 : 0;
    
    // reseteo los puntos del turno para el nuevo jugador
    puntosTurno = 0;
    actualizarInterfaz();
    mostrarMensaje(`Es el turno de ${jugadores[jugadorActual].nombre}`, 'info');
}

// el jugador se planta y suma sus puntos del turno
function plantarse() {
    if (!juegoIniciado) return;
    jugadores[jugadorActual].puntos += puntosTurno;
    mostrarMensaje(`${jugadores[jugadorActual].nombre} se plantó con ${puntosTurno} puntos`, 'info');
    actualizarInterfaz();
    verificarGanador();
    // Si no ganó, cambio al siguiente jugador
    if (juegoIniciado) {
        cambiarTurno();
    }
}

//VICTORIA - VERIFICAR GANADOR

// verifico si algún jugador llegó a 50 puntos
function verificarGanador() {
    jugadores.forEach((jugador, index) => {
        if (jugador.puntos >= 50) {
            juegoIniciado = false;
            mostrarResultados(jugador);
        }
    });
}

// resultados finales
function mostrarResultados(ganador) {
    // oculto la pantalla de juego
    document.getElementById('pantallaJuego').style.display = 'none';
    // muestro la pantalla de resultados
    document.getElementById('pantallaResultados').style.display = 'block';
    
    document.getElementById('mensajeGanador').textContent = `¡${ganador.nombre} ganó!`;
    document.getElementById('puntuacionGanador').textContent = `${ganador.puntos} puntos`;
    guardarResultado(ganador);
}

// guardo el resultado del juego para la tabla de posiciones
function guardarResultado(ganador) {
    const resultado = {
        nombre: ganador.nombre,
        puntaje: ganador.puntos,
        fecha: new Date().toLocaleDateString(),
        juego: 'Dados'
    };

    localStorage.setItem('ultimoJugadorDados', JSON.stringify(resultado));
}

// REINICIO - NUEVA PARTIDA

function reiniciarJuego() {
    // reseteo todas las variables globales
    jugadores = [];
    jugadorActual = 0;
    puntosTurno = 0;
    juegoIniciado = false;
    
    // vuelvo a la pantalla de inicio
    document.getElementById('pantallaResultados').style.display = 'none';
    document.getElementById('pantallaInicio').style.display = 'block';
    
    // limpio los campos de nombre
    document.getElementById('jugador1').value = '';
    document.getElementById('jugador2').value = '';
    
    // limpio los dados
    document.getElementById('dado1').querySelector('.cara-dado').textContent = '?';
    document.getElementById('dado2').querySelector('.cara-dado').textContent = '?';
    
    //limpio el mensaje
    mostrarMensaje('', 'info');
}

//EVENTOS

// espero a que la página se cargue completamente
document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("iniciarJuego").addEventListener("click", iniciarJuego);
    document.getElementById("lanzarDados").addEventListener("click", lanzarDados);
    document.getElementById("plantarse").addEventListener("click", plantarse);
    document.getElementById("jugarNuevamente").addEventListener("click", reiniciarJuego);
    
    document.getElementById("jugador1").addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            iniciarJuego();
        }
    });
    document.getElementById("jugador2").addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            iniciarJuego();
        }
    });
});