import "./style.css";
import type { Juego } from "./models/juego";
import type { Usuario } from "./models/usuario";
import type { Valoracion} from "./models/valoracion";
import type { UsuarioDTO } from "./models/usuario.dto";

const nombreProyecto: string = "GameShelf";

const descripcion: string =
  "Explorá videojuegos, compará precios y encontrá las mejores opciones según tu plataforma.";

const cantidadJuegos: number = 3;

const juegos: Juego[] = [
  {
    id: 1,
    nombre: "Red Dead Redemption 2",
    precio: 25000,
    genero: "Acción y aventura",
  },
  {
    id: 2,
    nombre: "Grand Theft Auto V",
    precio: 18000,
    genero: "Acción y aventura",
  },
  {
    id: 3,
    nombre: "Hogwarts Legacy",
    precio: 10000,
    genero: "Rol y aventura",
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
    fechaNacimiento: datos.fechaNacimiento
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
  juegoId: 1,
  usuarioId: 1,
  puntuacion: 5,
  comentario: "Una experiencia increíble",
};

valoraciones.push(nuevaValoracion);

console.log(valoraciones);

usuarios.push(nuevoUsuario);

console.log(usuarios);

const resultadoBusqueda = buscarJuego("Hogwarts Legacy");
console.log(resultadoBusqueda);

if (resultadoBusqueda) {
  const resultadoPrecio = obtenerPrecio(resultadoBusqueda);
  console.log(
    `El precio de ${resultadoBusqueda.nombre} es: $${resultadoPrecio}`,
  );
}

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

function mostrarJuegos(contenedor: HTMLDivElement) {
  for (const juego of juegos) {
    contenedor.innerHTML += `
      <div class="tarjetaJuego">
        <h3>${juego.nombre}</h3>
        <p>$${juego.precio}</p>
        <p>${juego.genero}</p>
      </div>
    `;
  }
}

if (juegosDisponibles) {
  mostrarJuegos(juegosDisponibles);
}
