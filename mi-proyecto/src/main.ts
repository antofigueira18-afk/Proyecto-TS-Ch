
import "./style.css";
import type { Juego } from "./models/juego";
import type { Usuario } from "./models/usuario";
import type { Valoracion, Puntuacion } from "./models/valoracion";
import type { UsuarioDTO } from "./models/usuario.dto";
import {
  validarJuegoExiste,
  validarPuntuacion,
  validarComentario,
} from "./utils/validaciones";

import rdr2Portada from "./assets/imagenes/portada-rdr2.jpg";
import gtaVPortada from "./assets/imagenes/portada-gtaV.jpg";
import hogwartsLegacyPortada from "./assets/imagenes/portada-hogwartslegacy.jpeg";
import houseFlipperPortada from "./assets/imagenes/portada-houseflipper.jpg";
import eFootballPortada from "./assets/imagenes/portada-efootball.jpg";
import plagueTalePortada from "./assets/imagenes/portada-aplaguetaleinnocence.png";
import cs2Portada from "./assets/imagenes/portada-counterstrike2.jpg";
import ageOfEmpiresPortada from "./assets/imagenes/portada-agreofempiresII.jpeg";
import needForSpeedHeatPortada from "./assets/imagenes/portada-nfsheat.jpg";

const nombreProyecto: string = "GameShelf";

const descripcion: string =
  "Explorá nuestro catálogo de videojuegos, descubrí nuevos títulos y disfrutá de tu biblioteca digital.";

const cantidadJuegos: number = 9;

const juegos: Juego[] = [
  {
    id: 1,
    nombre: "Red Dead Redemption 2",
    precio: 25000,
    genero: "Acción y aventura",
    descripcion:
      "Aventura de mundo abierto ambientada en el Viejo Oeste, donde acompañás a Arthur Morgan y a la banda de Van der Linde en una historia de supervivencia, lealtad y libertad.",
    portada: rdr2Portada,
  },
  {
    id: 2,
    nombre: "Grand Theft Auto V",
    precio: 18000,
    genero: "Acción y aventura",
    descripcion:
      "Juego de acción y mundo abierto ambientado en Los Santos, donde tres protagonistas se ven involucrados en una serie de atracos, negocios y conflictos criminales.",
    portada: gtaVPortada,
  },
  {
    id: 3,
    nombre: "Hogwarts Legacy",
    precio: 10000,
    genero: "Rol y aventura",
    descripcion:
      "RPG de mundo abierto ambientado en el universo mágico de Harry Potter, donde explorás Hogwarts, aprendés hechizos y descubrís secretos en una aventura propia.",
    portada: hogwartsLegacyPortada,
  },
  {
    id: 4,
    nombre: "House Flipper",
    precio: 1000,
    genero: "Simulación y construcción",
    descripcion:
      "Renovación y decoración de viviendas. Comprás propiedades, realizás reparaciones y las transformás para venderlas o dejarlas a tu gusto.",
    portada: houseFlipperPortada,
  },
  {
    id: 5,
    nombre: "eFootball",
    precio: 0,
    genero: "Deportes y fútbol",
    descripcion:
      "Simulador de fútbol gratuito que permite disputar partidos, armar equipos y competir online. Incluye compras dentro del juego.",
    portada: eFootballPortada,
  },
  {
    id: 6,
    nombre: "A Plague Tale: Innocence",
    precio: 4000,
    genero: "Acción y aventura, sigilo",
    descripcion:
      "Aventura narrativa ambientada en la Francia medieval, donde Amicia y su hermano Hugo deben sobrevivir en medio de la guerra, la persecución y una misteriosa plaga.",
    portada: plagueTalePortada,
  },
  {
    id: 7,
    nombre: "Counter-Strike 2",
    precio: 0,
    genero: "Acción y disparos en primera persona",
    descripcion:
      "Shooter táctico competitivo por equipos, con enfrentamientos entre terroristas y antiterroristas. Es gratuito y cuenta con compras dentro del juego.",
    portada: cs2Portada,
  },
  {
    id: 8,
    nombre: "Age of Empires II: Definitive Edition",
    precio: 20000,
    genero: "Estrategia en tiempo real",
    descripcion:
      "Edición remasterizada del clásico de estrategia, donde desarrollás civilizaciones, administrás recursos, construís imperios y dirigís ejércitos.",
    portada: ageOfEmpiresPortada,
  },
  {
    id: 9,
    nombre: "Need for Speed Heat",
    precio: 8000,
    genero: "Carreras y conducción",
    descripcion:
      "Juego de carreras callejeras ambientado en Palm City, donde competís en eventos legales durante el día y participás de carreras clandestinas durante la noche, mientras escapás de la policía.",
    portada: needForSpeedHeatPortada,
  },
];

function buscarJuego(nombre: string): Juego | undefined {
  return juegos.find((juego) => juego.nombre === nombre);
}

function obtenerPrecio(juego: Juego): number {
  return juego.precio;
}

let siguienteId = 1;

function crearUsuario(datos: UsuarioDTO): Usuario {
  const nuevoUsuario: Usuario = {
    id: siguienteId,
    nombreUsuario: datos.nombreUsuario,
    email: datos.email,
    fechaNacimiento: datos.fechaNacimiento,
  };

  siguienteId++;

  return nuevoUsuario;
}

const datosRegistro: UsuarioDTO = {
  nombreUsuario: "jugadora123",
  email: "jugadora@email.com",
  fechaNacimiento: "1996-08-14",
};

const nuevoUsuario = crearUsuario(datosRegistro);

const usuarios: Usuario[] = [];
const valoraciones: Valoracion[] = [];

const nuevaValoracion: Valoracion = {
  id: 1,
  juegoId: 1,
  usuarioId: 1,
  puntuacion: 5,
  comentario: "Una experiencia increíble",
};

valoraciones.push(nuevaValoracion);

usuarios.push(nuevoUsuario);

const resultadoBusqueda = buscarJuego("Hogwarts Legacy");
console.log(resultadoBusqueda);

if (resultadoBusqueda) {
  const resultadoPrecio = obtenerPrecio(resultadoBusqueda);
  console.log(
    `El precio de ${resultadoBusqueda.nombre} es: $${resultadoPrecio}`,
  );
}

let siguienteIdValoracion = 2;

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `
    <main class="contenedor">
      <h1>${nombreProyecto}</h1>
      <p>${descripcion}</p>
      <button id="btnBienvenida">Comenzar</button>
      <p id="mensaje"></p>
      <section>
        <h2>Videojuegos disponibles</h2>
        <div class="listaJuegos"></div>
      </section>
      <section class="detalleJuego" hidden>
        <h2 class="nombreJuegoSeleccionado"></h2>
        <p class="descripcionJuego"></p>
        <p class="generoJuego"></p>
        <p class="precioJuego"></p>
        <div class="valoracionesJuego"></div>
        <form class="formularioValoracion">
          <h3>Dejá tu valoración</h3>
          <p class="mensajeError" aria-live="polite"></p>
          <div class="campoFormulario">
            <label for="juegoValorado">Videojuego</label>
            <select id="juegoValorado" name="juegoId" required>
              <option value="">Seleccioná un videojuego</option>
            </select>
          </div>

          <div class="campoFormulario">
            <label for="puntuacion">Puntuación</label>
            <select id="puntuacion" name="puntuacion" required>
              <option value="">Seleccioná una puntuación</option>
              <option value="1">1 - Muy malo</option>
              <option value="2">2 - Malo</option>
              <option value="3">3 - Regular</option>
              <option value="4">4 - Muy bueno</option>
              <option value="5">5 - Excelente</option>
            </select>
          </div>

          <div class="campoFormulario">
            <label for="comentario">Comentario (opcional)</label>
            <textarea
              id="comentario"
              name="comentario"
              placeholder="Contanos qué te pareció el juego..."
            ></textarea>
          </div>

          <button type="submit">Publicar valoración</button>
        </form>
      </section>
    </main>
  `;
}

const boton = document.querySelector<HTMLButtonElement>("#btnBienvenida");
const mensaje = document.querySelector<HTMLParagraphElement>("#mensaje");

if (boton && mensaje) {
  boton.addEventListener("click", () => {
    mensaje.textContent = `¡Bienvenida a GameShelf! Tenemos ${cantidadJuegos} videojuegos disponibles para explorar.`;
  });
}

const juegosDisponibles = document.querySelector<HTMLDivElement>(".listaJuegos");
const detalleJuego = document.querySelector<HTMLElement>(".detalleJuego");
const nombreJuegoSeleccionado = document.querySelector<HTMLHeadingElement>(".nombreJuegoSeleccionado");
const descripcionJuego = document.querySelector<HTMLParagraphElement>(".descripcionJuego");
const generoJuego = document.querySelector<HTMLParagraphElement>(".generoJuego");
const precioJuego = document.querySelector<HTMLParagraphElement>(".precioJuego");
const formularioValoracion = document.querySelector<HTMLFormElement>(".formularioValoracion");
const juegoValorado = document.querySelector<HTMLSelectElement>("#juegoValorado");
const contenedorValoraciones = document.querySelector<HTMLDivElement>(".valoracionesJuego");
const mensajeError = document.querySelector<HTMLParagraphElement>(".mensajeError");

if (juegosDisponibles) {
  juegosDisponibles.addEventListener("click", (event) => {
    const tarjeta = (event.target as HTMLElement).closest(".tarjetaJuego");

    if (tarjeta instanceof HTMLElement) {
      const idJuego = Number(tarjeta.dataset.juegoId);
      const juegoSeleccionado = juegos.find((juego) => juego.id === idJuego);

      if (
        juegoSeleccionado &&
        detalleJuego &&
        nombreJuegoSeleccionado &&
        descripcionJuego &&
        generoJuego &&
        precioJuego &&
        contenedorValoraciones
      ) {
        if (juegoValorado) {
          juegoValorado.value = String(juegoSeleccionado.id);
        }

        detalleJuego.hidden = false;
        nombreJuegoSeleccionado.textContent = juegoSeleccionado.nombre;
        descripcionJuego.textContent = juegoSeleccionado.descripcion;
        generoJuego.textContent = juegoSeleccionado.genero;
        precioJuego.textContent = `Precio: $${juegoSeleccionado.precio.toLocaleString("es-AR")}`;

        mostrarValoraciones(contenedorValoraciones, juegoSeleccionado.id);
      }
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && detalleJuego) {
    detalleJuego.hidden = true;
  }
});

document.addEventListener("click", (event) => {
  if (
    detalleJuego &&
    juegosDisponibles &&
    event.target instanceof Node &&
    !detalleJuego.contains(event.target) &&
    !juegosDisponibles.contains(event.target)
  ) {
    detalleJuego.hidden = true;
  }
});

if (formularioValoracion) {
  formularioValoracion.addEventListener("submit", (event) => {
    event.preventDefault();

    const datosFormulario = new FormData(formularioValoracion);
    const juegoId = datosFormulario.get("juegoId");
    const puntuacion = datosFormulario.get("puntuacion");
    const comentario = datosFormulario.get("comentario");

    if (
      typeof juegoId !== "string" ||
      typeof puntuacion !== "string" ||
      typeof comentario !== "string"
    ) {
      return;
    }

    const idJuego = Number(juegoId);
    const puntos = Number(puntuacion);

    if (!validarJuegoExiste(idJuego, juegos)) {
      if (mensajeError) {
        mensajeError.textContent = "El videojuego seleccionado no es válido.";
      }
      return;
    }

    if (!validarPuntuacion(puntos)) {
      if (mensajeError) {
        mensajeError.textContent = "La puntuación debe estar entre 1 y 5.";
      }
      return;
    }

    if (!validarComentario(comentario)) {
      if (mensajeError) {
        mensajeError.textContent = "El comentario debe tener al menos 5 palabras.";
      }
      return;
    }

    if (mensajeError) {
      mensajeError.textContent = "";
    }

    const comentarioLimpio = comentario.trim();

    const nuevaValoracion: Valoracion = {
      id: siguienteIdValoracion,
      juegoId: idJuego,
      usuarioId: nuevoUsuario.id,
      puntuacion: puntos as Puntuacion,
      comentario: comentarioLimpio,
    };

    siguienteIdValoracion++;

    valoraciones.push(nuevaValoracion);

    if (contenedorValoraciones) {
      mostrarValoraciones(contenedorValoraciones, idJuego);
    }

    formularioValoracion.reset();
  });
}

function mostrarJuegos(contenedor: HTMLDivElement) {
  for (const juego of juegos) {
    contenedor.innerHTML += `
      <div class="tarjetaJuego" data-juego-id="${juego.id}">
        <img src="${juego.portada}" alt="${juego.nombre}" class="portadaJuego">
      </div>
    `;
  }
}

function cargarJuegosEnFormulario() {
  if (juegoValorado) {
    juegos.forEach((juego) => {
      const opcion = document.createElement("option");

      opcion.value = String(juego.id);
      opcion.textContent = juego.nombre;

      juegoValorado.appendChild(opcion);
    });
  }
}

function mostrarValoraciones(
  contenedor: HTMLDivElement,
  juegoId: number
) {
  const valoracionesDelJuego = valoraciones.filter(
    (valoracion) => valoracion.juegoId === juegoId
  );

  contenedor.replaceChildren();

  for (const valoracion of valoracionesDelJuego) {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjetaValoracion";

    const usuario = usuarios.find(
      (usuario) => usuario.id === valoracion.usuarioId
    );

    const nombreUsuario = document.createElement("h4");
    nombreUsuario.textContent = usuario
      ? usuario.nombreUsuario
      : "Usuario desconocido";

    tarjeta.appendChild(nombreUsuario);

    const elementoPuntuacion = document.createElement("p");
    elementoPuntuacion.textContent = `Puntuación: ${valoracion.puntuacion}/5`;
    tarjeta.appendChild(elementoPuntuacion);

    if (valoracion.comentario) {
      const comentario = document.createElement("p");
      comentario.textContent = valoracion.comentario;
      tarjeta.appendChild(comentario);
    }

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar valoración";
    
    botonEliminar.addEventListener("click", (event) => {
      event.stopPropagation();

      const indice = valoraciones.findIndex(
        (elemento) => elemento.id === valoracion.id
      );

      if (indice !== -1) {
        valoraciones.splice(indice, 1);
        mostrarValoraciones(contenedor, juegoId);
      }
    });

    tarjeta.appendChild(botonEliminar);
    contenedor.appendChild(tarjeta);
  }
}

if (juegosDisponibles) {
  mostrarJuegos(juegosDisponibles);
}

cargarJuegosEnFormulario();
