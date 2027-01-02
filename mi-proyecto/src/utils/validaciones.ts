import type { Juego } from "../models/juego";

export function validarJuegoExiste(
  juegoId: number,
  juegos: Juego[]
): boolean {
  return juegos.some((juego) => juego.id === juegoId);
}

export function validarPuntuacion(puntuacion: number): boolean {
  return puntuacion >= 1 && puntuacion <= 5;
}

export function validarComentario(comentario: string): boolean {
  const comentarioLimpio = comentario.trim();

  if (comentarioLimpio === "") {
    return true;
  }

  const palabras = comentarioLimpio.split(/\s+/);

  return palabras.length >= 5;
}