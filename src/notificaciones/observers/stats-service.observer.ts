import { Injectable } from "@nestjs/common";
import { INotificacionObserver } from "./notificacion-observer.interface";

@Injectable()
export class StatsServiceObserver implements INotificacionObserver {
  private estadisticas = new Map<number, any>();

  async actualizar(usuarioId: number, tipo: string, mensaje: string, datos?: any): Promise<void> {
    if (!this.estadisticas.has(usuarioId)) {
      this.estadisticas.set(usuarioId, {
        metasCompletadas: 0,
        planesCreados: 0,
        recordatoriosEnviados: 0,
        ultimaActualizacion: new Date()
      });
    }

    const stats = this.estadisticas.get(usuarioId);

    switch (tipo) {
      case 'meta_completada':
        stats.metasCompletadas++;
        break;
      case 'plan_creado':
        stats.planesCreados++;
        break;
      case 'recordatorio':
        stats.recordatoriosEnviados++;
        break;
    }

    stats.ultimaActualizacion = new Date();
    
    console.log(`📊 Estadísticas actualizadas para usuario ${usuarioId}:`, stats);
  }

  getEstadisticas(usuarioId: number) {
    return this.estadisticas.get(usuarioId);
  }
}