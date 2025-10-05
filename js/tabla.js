//MOSTRAR TABLA
/* Tomamos el array de jugadores y generamos el HTML necesario
para mostrar la tabla con posiciones, nombres y puntajes.*/

function mostrarTabla(tabla) {
    let html = '<table>';
    // encabezado
    html += '<tr><th>Posición</th><th>Jugador</th><th>Puntaje</th></tr>';
    // Si no hay jugadores registrados
    if (tabla.length === 0) {
    html += '<tr><td colspan="3">No hay jugadores registrados</td></tr>';
    } else {
       tabla.forEach((jugador, index) => {
        const posicion = index + 1;         
        let icono;
        if (posicion === 1) {
        icono = '🥇'; 
    } else if (posicion === 2) {
        icono = '🥈';
    } else if (posicion === 3) {
        icono = '🥉';
    } else {
        icono = posicion;
    }
    // Agrega una fila de la tabla con la información del jugador
    html += `<tr>
    <td class="posicion">${icono}</td>
    <td>${jugador.nombre}</td>
    <td class="puntaje">${jugador.puntaje}</td>
    </tr>`;
    });
    }
    html += '</table>';
    document.getElementById('tabla').innerHTML = html;
}

//OBTENER RESULTADOS

function obtenerUltimoJuego() {
    // Intenta obtener los datos de cada juego desde el almacenamiento local
    const datosCartas = localStorage.getItem('ultimoJugadorCartas');
    const datosDados = localStorage.getItem('ultimoJugadorDados');
    const datosPreguntas = localStorage.getItem('ultimoJugadorPreguntas');
    
    // Devuelve el primer juego que encuentre con datos
    if (datosCartas) return JSON.parse(datosCartas);
    if (datosDados) return JSON.parse(datosDados);
    if (datosPreguntas) return JSON.parse(datosPreguntas);

    return null;
}

function obtenerTodosLosResultados() {
    const todosLosResultados = [];
    
    // Obtiene los datos de cada juego
    const datosCartas = localStorage.getItem('ultimoJugadorCartas');
    const datosDados = localStorage.getItem('ultimoJugadorDados');
    const datosPreguntas = localStorage.getItem('ultimoJugadorPreguntas');

    if (datosCartas) {
        const resultadoCartas = JSON.parse(datosCartas);
        resultadoCartas.juego = 'Cartas';
        todosLosResultados.push(resultadoCartas);
    }
    if (datosDados) {
        const resultadoDados = JSON.parse(datosDados);
        resultadoDados.juego = 'Dados';
        todosLosResultados.push(resultadoDados);
    }
    if (datosPreguntas) {
        const resultadoPreguntas = JSON.parse(datosPreguntas);
        resultadoPreguntas.juego = 'Preguntas';
        todosLosResultados.push(resultadoPreguntas);
    }
    return todosLosResultados;
}

//ACTUALIZACIÓN
function actualizarTabla() {
    // Obtiene el resultado del último juego jugado
    const ultimoJuego = obtenerUltimoJuego();
    
    if (!ultimoJuego) {
        let tabla = JSON.parse(localStorage.getItem('tablaPosiciones') || '[]');
        if (tabla.length === 0) {
            mostrarMensajeSinDatos();
            return;
        }
        mostrarTabla(tabla);
        return;
    }

    const todosLosResultados = obtenerTodosLosResultados();
    let tablaExistente = JSON.parse(localStorage.getItem('tablaPosiciones') || '[]');
    
    todosLosResultados.forEach(nuevoResultado => {
        // Busca si el jugador ya existe en la tabla
        const jugadorExistente = tablaExistente.find(jugador => 
            jugador.nombre === nuevoResultado.nombre
        );
        
        if (jugadorExistente) {
            if (nuevoResultado.puntaje > jugadorExistente.puntaje) {
                jugadorExistente.puntaje = nuevoResultado.puntaje;
                jugadorExistente.juego = nuevoResultado.juego;
                console.log(`Actualizado ${jugadorExistente.nombre}: ${jugadorExistente.puntaje} puntos`);
            }
        } else {
            // Si es un jugador nuevo, lo agrega a la tabla
            tablaExistente.push(nuevoResultado);
            console.log(`Nuevo jugador: ${nuevoResultado.nombre} con ${nuevoResultado.puntaje} puntos`);
        }
    });
    
    // Ordena la tabla por puntuación (de mayor a menor)
    tablaExistente.sort((a, b) => b.puntaje - a.puntaje);

    // Toma solo los primeros 10 jugadores (top 10)
    const tablaTop10 = tablaExistente.slice(0, 10);
    
    // Guarda la tabla actualizada en el almacenamiento local
    localStorage.setItem('tablaPosiciones', JSON.stringify(tablaTop10));
    
    // Limpia los datos del último juego para evitar duplicados
    localStorage.removeItem('ultimoJugadorCartas');
    localStorage.removeItem('ultimoJugadorDados');
    localStorage.removeItem('ultimoJugadorPreguntas');
    
    // Muestra la tabla actualizada en pantalla
    mostrarTabla(tablaTop10);
}

function limpiarTabla() {
    // Elimina la tabla de posiciones del almacenamiento local
    localStorage.removeItem('tablaPosiciones');
    
    // Elimina los datos de todos los juegos
    localStorage.removeItem('ultimoJugadorCartas');
    localStorage.removeItem('ultimoJugadorDados');
    localStorage.removeItem('ultimoJugadorPreguntas');
    
    // Muestra una tabla vacía
    mostrarTabla([]);
    
    // Muestra un mensaje de confirmación
    alert('Tabla de posiciones limpiada correctamente');
}

// DATOS
function formatearNumero(numero) {
    // Convierte el número a string y agrega separadores de miles
    return numero.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// estadísticas generales
function obtenerEstadisticas(tabla) {
    // Si no hay jugadores, devuelve estadísticas vacías
    if (tabla.length === 0) {
        return {
            totalJugadores: 0,
            puntajeMaximo: 0,
            puntajeMinimo: 0,
            puntajePromedio: 0
        };
    }
    
    // Calcula el puntaje máximo
    const puntajeMaximo = Math.max(...tabla.map(jugador => jugador.puntaje));
    
    // Calcula el puntaje mínimo
    const puntajeMinimo = Math.min(...tabla.map(jugador => jugador.puntaje));
    
    // Calcula el puntaje promedio
    const sumaTotal = tabla.reduce((suma, jugador) => suma + jugador.puntaje, 0);
    const puntajePromedio = Math.round(sumaTotal / tabla.length);
    
    return {
        totalJugadores: tabla.length,
        puntajeMaximo: puntajeMaximo,
        puntajeMinimo: puntajeMinimo,
        puntajePromedio: puntajePromedio
    };
}

//EVENTOS

// Espera a que la página se cargue completamente
document.addEventListener("DOMContentLoaded", function() {
    // La tabla se actualiza automáticamente cuando se carga la página
    actualizarTabla();
    
    // botón de limpiar tabla
    const botonLimpiar = document.getElementById('limpiarTabla');
    if (botonLimpiar) {
        botonLimpiar.addEventListener('click', limpiarTabla);
    }
});

//Muestra un mensaje cuando no hay datos en la tabla
function mostrarMensajeSinDatos() {
    const tablaElement = document.getElementById('tabla');
    if (tablaElement) {
        tablaElement.innerHTML = `
            <div style="text-align: center; padding: 2rem; background: #f8f9fa; border-radius: 8px; margin: 1rem 0;">
                <h3 style="color: var(--color-primario); margin-bottom: 1rem;">¡Aún no hay jugadores registrados!</h3>
                <p style="color: var(--color-texto); margin-bottom: 1rem;">
                    Para ver la tabla de posiciones, necesitas jugar alguno de nuestros juegos:
                </p>
                <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                    <a href="cartas.html" class="btn btn-primario" style="text-decoration: none;">Juego de Cartas</a>
                    <a href="dados.html" class="btn btn-primario" style="text-decoration: none;">Juego de Dados</a>
                    <a href="preguntas.html" class="btn btn-primario" style="text-decoration: none;">Juego de Preguntas</a>
                </div>
                <p style="color: #6b5555; font-size: 0.9rem; margin-top: 1rem;">
                    Una vez que termines un juego, tu puntaje aparecerá aquí automáticamente.
                </p>
            </div>
        `;
    }
}