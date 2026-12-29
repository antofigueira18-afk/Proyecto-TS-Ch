export interface Juego {
  readonly id: number;
  nombre: string;
  precio: number;
  genero: string;
  descripcion?: string;
}