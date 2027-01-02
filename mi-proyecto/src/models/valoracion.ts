export interface Valoracion {
    id: number;
    juegoId: number;
    usuarioId: number;
    puntuacion: Puntuacion;
    comentario?: string;
}

export type Puntuacion = 1 | 2 | 3 | 4 | 5;