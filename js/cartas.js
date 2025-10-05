// Variables globales
let puntosJugador = 0;
let puntosComputadora = 0;
let nombreJugador;
let manoJugador = [];
let manoComputadora = [];
let mazo = [];
let desempate = false; 
let cartaDescartada

// Actualizar marcador visual
const actualizarMarcador = () => {
  document.getElementById("puntosJugador").textContent = puntosJugador;
  document.getElementById("puntosComputadora").textContent = puntosComputadora;
};

// Iniciar el juego
function iniciarJuego() {
  const nombre1 = document.getElementById('jugador1').value;
  if (nombre1 === "") {
    alert("Por favor, ingresá tu nombre");
    return;
  }
  nombreJugador = nombre1;

  // Generar y mezclar el mazo
  mazo = mezclarMazo(generarMazo());

  // Repartir cartas
  const reparto = repartirCartas(mazo);
  manoJugador = reparto.manoJugador;
  manoComputadora = reparto.manoComputadora;
  mazo = reparto.mazo;

  // Mostrar manos
 mostrarCartas(manoJugador, "cartasJugador", false, descartarCarta);
  mostrarCartas(manoComputadora, "cartasComputadora", true);
  actualizarMarcador();

  // Ocultar mensajes al inicio
  const mensajePar = document.getElementById("mensajePar");
  const mensajeParComputadora = document.getElementById("mensajeParComputadora");
  const mensajeFinal = document.getElementById("mensajeFinal");
  
  if (mensajePar) mensajePar.style.display = "none";
  if (mensajeParComputadora) mensajeParComputadora.style.display = "none";
  if (mensajeFinal) mensajeFinal.style.display = "none";

  //Pantalla de juego
  document.getElementById("pantallaInicio").style.display = "none";
  document.getElementById("pantallaJuego").style.display = "block";
  document.getElementById("nombreIngresado").textContent = nombre1;
}

// Mazo
const palos = ['oros', 'copas', 'espadas', 'bastos'];
const valores = ['1', '2', '3', '4', '5', '6', '7', 'sota', 'caballo', 'rey'];

// Creo un nuevo array combinando los anteriores
const generarMazo = () => {
  const nuevoMazo = [];
  valores.forEach(valor => {
    palos.forEach(palo => {
      nuevoMazo.push({ valor, palo });
    });
  });
  return nuevoMazo;
};

// Mezclar las cartas
const mezclarMazo = (mazo) => {
  for (let i = mazo.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mazo[i], mazo[j]] = [mazo[j], mazo[i]];
  }
  // volver a generar mazo para no quedarse sin cartas antes de terminar el juego
if (mazo.length == 4) {
    return generarMazo();
  }
  return mazo;
};


// Repartir las cartas iniciales
const repartirCartas = (mazo) => {
  if (mazo.length <= 4) {
    mazo = generarMazo();
  }

  const manoJugador = mazo.splice(0, 2);
  const manoComputadora = mazo.splice(0, 2);
  return { manoJugador, manoComputadora, mazo };
};

// Mostrar las cartas - se puede clickear para que elijas qué carta querés tirar
const mostrarCartas = (mano, contenedorId, ocultas = false, onClick = null) => {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = "";
// Se verifica que la carta existe para evitar error undefined
if (!mano || mano.length == 0) {
    return;
  }

  mano.forEach((carta, i) => {
    if (!carta || !carta.palo || !carta.valor) {
      return; // Saltar esta carta y continuar con la siguiente
    }

    const cartaDiv = document.createElement("div");
    cartaDiv.className = "carta";

    const img = document.createElement("img");
    img.src = ocultas
      ? "../img/dorso.png"
      : `../img/cartas/${carta.palo}_${carta.valor}.png`;
    img.alt = ocultas ? "Carta oculta" : `${carta.valor} de ${carta.palo}`;
    img.className = "imagen-carta";

    if (onClick && !ocultas) {
      img.addEventListener("click", () => onClick(i));
    }

    cartaDiv.appendChild(img);
    contenedor.appendChild(cartaDiv);
  });
};

// Sacar nueva carta y eliminar del mazo
const sacarCartaAlAzar = (mazo) => {
  const indice = Math.floor(Math.random() * mazo.length);
  const carta = mazo.splice(indice, 1)[0]; 
  return carta;
};

// Vamos a ver si se generó un par
const tienePar = (mano) => mano[0].valor === mano[1].valor;

const mostrarMensajePar = (mano) => {
  const mensaje = document.getElementById("mensajePar");
  if (tienePar(mano)) {
    puntosJugador++;
    mensaje.textContent = "¡Formaste un par!";
    mensaje.style.display = "block";
  } else {
    mensaje.textContent = "";
    mensaje.style.display = "none";
  }
  actualizarMarcador();
};

// Guardar puntos y verificación de desempate
const verificarFinDePartida = () => {
  const mensajeFinal = document.getElementById("mensajeFinal");
  
  if (puntosJugador == 3 && puntosComputadora == 3) {
    mensajeFinal.textContent = "¡Empate! Se juega una ronda de desempate.";
    mensajeFinal.style.display = "block";
    desempate = true; // Marcar que es desempate
    // Reiniciar el juego para la ronda de desempate
    setTimeout(() => {
      iniciarJuego();
    }, 2000);
  } else if (puntosJugador == 3) {
    mensajeFinal.textContent = " ¡Ganaste la partida!";
    mensajeFinal.style.display = "block";
    localStorage.setItem('ultimoJugadorCartas', JSON.stringify({
      nombre: nombreJugador,
      puntaje: puntosJugador,
    }));
  } else if (puntosComputadora == 3) {
    mensajeFinal.textContent = "La computadora ganó la partida.";
    mensajeFinal.style.display = "block";
  } else {
    mensajeFinal.textContent = "";
    mensajeFinal.style.display = "none";
  }
};


// Descarte
const descartarCarta = (indice) => {
  cartaDescartada = manoJugador.splice(indice, 1)[0];
  
  // Mostrar la carta descartada
  const zonaDescarte = document.getElementById("zonaDescarte");
  if (zonaDescarte) {
    zonaDescarte.innerHTML = "";
    
    const cartaDiv = document.createElement("div");
    cartaDiv.className = "carta";

    const img = document.createElement("img");
    img.src = `../img/cartas/${cartaDescartada.palo}_${cartaDescartada.valor}.png`;
    img.alt = `${cartaDescartada.valor} de ${cartaDescartada.palo}`;
    img.className = "imagen-carta";

    cartaDiv.appendChild(img);
    zonaDescarte.appendChild(cartaDiv);
  }

  // Verificar si hay cartas en el mazo
  if (mazo.length === 0) {
    // Si no hay cartas, regenerar el mazo
    mazo = mezclarMazo(generarMazo());
  }

  const nuevaCarta = mazo.splice(0, 1)[0];
  manoJugador.push(nuevaCarta);

  mostrarCartas(manoJugador, "cartasJugador", false, descartarCarta);
  mostrarMensajePar(manoJugador);

  // Turno automático de la computadora
  turnoComputadora();
  verificarFinDePartida();
};

// Para el turno de la computadora
const turnoComputadora = () => {
    // Verificar si hay cartas en el mazo
    if (mazo.length === 0) {
      // Si no hay cartas, regenerar el mazo
      mazo = mezclarMazo(generarMazo());
    }

  const indice = Math.floor(Math.random() * manoComputadora.length);
  cartaDescartada = manoComputadora.splice(indice, 1)[0];
  manoComputadora.push(mazo.splice(0, 1)[0]);

  // Mostrar la carta descartada por la computadora
  const zonaDescarte = document.getElementById("zonaDescarte");
  if (zonaDescarte) {
    zonaDescarte.innerHTML = "";
    
    const cartaDiv = document.createElement("div");
    cartaDiv.className = "carta";

    const img = document.createElement("img");
    img.src = `../img/cartas/${cartaDescartada.palo}_${cartaDescartada.valor}.png`;
    img.alt = `${cartaDescartada.valor} de ${cartaDescartada.palo}`;
    img.className = "imagen-carta";

    cartaDiv.appendChild(img);
    zonaDescarte.appendChild(cartaDiv);
  }

  mostrarCartas(manoComputadora, "cartasComputadora", true);
  mostrarMensajeParComputadora(manoComputadora);
};

const mostrarMensajeParComputadora = (mano) => {
  const mensaje = document.getElementById("mensajeParComputadora");

  if (tienePar(mano)) {
    puntosComputadora++;
    mensaje.textContent = "La computadora formó un par.";
    mensaje.style.display = "block";
    
    // Revelar las cartas
    mostrarCartas(manoComputadora, "cartasComputadora", false);
  } else {
    mensaje.textContent = "";
    mensaje.style.display = "none";

    // Mantener ocultas
    mostrarCartas(manoComputadora, "cartasComputadora", true);
  }

  actualizarMarcador();
  verificarFinDePartida();
};

// Envío de puntuación a la tabla
const guardarResultado = () => {

  localStorage.setItem('ultimoJugadorCartas', JSON.stringify({
    nombre: nombreJugador,
    puntaje: puntosJugador,
  }));
};

// Función para reiniciar el juego
const reiniciarJuego = () => {
  // Resetear variables
  puntosJugador = 0;
  puntosComputadora = 0;
  manoJugador = [];
  manoComputadora = [];
  mazo = [];
  cartaDescartada = null;
  desempate = false;

  // Limpiar mensajes
  const mensajePar = document.getElementById("mensajePar");
  const mensajeParComputadora = document.getElementById("mensajeParComputadora");
  const mensajeFinal = document.getElementById("mensajeFinal");
  const nombreIngresado = document.getElementById("nombreIngresado");
  
  if (mensajePar) {
    mensajePar.textContent = "";
    mensajePar.style.display = "none";
  }
  if (mensajeParComputadora) {
    mensajeParComputadora.textContent = "";
    mensajeParComputadora.style.display = "none";
  }
  if (mensajeFinal) {
    mensajeFinal.textContent = "";
    mensajeFinal.style.display = "none";
  }
  if (nombreIngresado) nombreIngresado.textContent = "";

  // Limpiar zona de descarte
  const zonaDescarte = document.getElementById("zonaDescarte");
  if (zonaDescarte) zonaDescarte.innerHTML = "";

  // Limpiar cartas
  const cartasJugador = document.getElementById("cartasJugador");
  const cartasComputadora = document.getElementById("cartasComputadora");
  if (cartasJugador) cartasJugador.innerHTML = "";
  if (cartasComputadora) cartasComputadora.innerHTML = "";

  // Actualizar marcador
  actualizarMarcador();

  // Cambiar pantalla
  const pantallaJuego = document.getElementById("pantallaJuego");
  const pantallaInicio = document.getElementById("pantallaInicio");
  
  if (pantallaJuego) pantallaJuego.style.display = "none";
  if (pantallaInicio) pantallaInicio.style.display = "block";
  
  // Limpiar input
  const nombreInput = document.getElementById('jugador1');
  if (nombreInput) nombreInput.value = "";
};

// Eventos
document.getElementById('iniciarJuego').addEventListener('click', iniciarJuego);

// Evento para el botón de reinicio
document.addEventListener('DOMContentLoaded', function() {
  const botonReiniciar = document.getElementById('reiniciarJuego');
  if (botonReiniciar) {
    botonReiniciar.addEventListener('click', reiniciarJuego);
  }
});
