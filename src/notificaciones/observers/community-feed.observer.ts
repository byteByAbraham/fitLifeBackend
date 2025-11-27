import { Injectable } from "@nestjs/common";
import { INotificacionObserver } from "./notificacion-observer.interface";

@Injectable()
export class CommunityFeedObserver implements INotificacionObserver {
  private feedComunitario: Array<{
    usuarioId: number;
    tipo: string;
    mensaje: string;
    timestamp: Date;
  }> = [];

  async actualizar(usuarioId: number, tipo: string, mensaje: string, datos?: any): Promise<void> {
    if (tipo === 'meta_completada' || tipo === 'logro') {
      const entradaFeed = {
        usuarioId,
        tipo,
        mensaje: this.adaptarMensajeComunitario(mensaje),
        timestamp: new Date()
      };

      this.feedComunitario.unshift(entradaFeed);
      
      // Mantener solo las últimas 100 entradas
      if (this.feedComunitario.length > 100) {
        this.feedComunitario = this.feedComunitario.slice(0, 100);
      }

      console.log(`👥 Entrada agregada al feed comunitario: ${entradaFeed.mensaje}`);
    }
  }

  private adaptarMensajeComunitario(mensaje: string): string {
    // Adaptar el mensaje para el feed comunitario
    return mensaje.replace('Tu', 'Un usuario')
                 .replace('te', 'se')
                 .replace('Tú', 'Alguien');
  }

  getFeedComunitario() {
    return this.feedComunitario;
  }
}