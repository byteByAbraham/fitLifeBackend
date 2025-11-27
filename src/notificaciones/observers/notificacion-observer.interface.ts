export interface INotificacionObserver {
  actualizar(usuarioId: number, tipo: string, mensaje: string, datos?: any): Promise<void>;
}