import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Notificacion } from "../../entities/notificacion.entity";
import { INotificacionObserver } from "./notificacion-observer.interface";

@Injectable()
export class NotificacionServiceObserver implements INotificacionObserver {
  constructor(
    @InjectRepository(Notificacion)
    private readonly notificacionRepository: Repository<Notificacion>,
  ) {}

  async actualizar(usuarioId: number, tipo: string, mensaje: string, datos?: any): Promise<void> {
    const notificacion = this.notificacionRepository.create({
      usuarioId,
      tipo: tipo as any,
      titulo: this.generarTitulo(tipo),
      mensaje,
      leida: false,
    });
    
    await this.notificacionRepository.save(notificacion);
    console.log(`📨 Notificación guardada para usuario ${usuarioId}: ${mensaje}`);
  }

  private generarTitulo(tipo: string): string {
    const titulos = {
      'meta_completada': '🎉 Meta Completada',
      'plan_creado': '📋 Plan Creado',
      'recordatorio': '⏰ Recordatorio',
      'logro': '🏆 Nuevo Logro',
      'estadistica': '📊 Estadística Actualizada'
    };
    return titulos[tipo] || 'Nueva Notificación';
  }
}