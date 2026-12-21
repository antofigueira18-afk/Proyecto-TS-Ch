import "./style.css";

const nombreProyecto: string = "Mi aplicación frontend";

const descripcion: string =
  "Proyecto desarrollado con HTML, CSS y TypeScript.";

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `
    <main class="contenedor">
      <h1>${nombreProyecto}</h1>
      <p>${descripcion}</p>
      <button id="btnBienvenida">Comenzar</button>
      <p id="mensaje"></p>
    </main>
  `;
}

const boton = document.querySelector<HTMLButtonElement>(
  "#btnBienvenida"
);

const mensaje = document.querySelector<HTMLParagraphElement>(
  "#mensaje"
);

if (boton && mensaje) {
  boton.addEventListener("click", () => {
    mensaje.textContent =
      "¡Tu aplicación TypeScript está funcionando!";
  });
}

