import { Injectable, NotFoundException } from "@nestjs/common";
import { LessThanOrEqual, Repository, MoreThanOrEqual } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Notificacion } from "../entities/notificacion.entity";
import { CreateNotificacionDto } from "./dto/create-notificacion.dto";
import { PlanEjercicio } from "../entities/plan-ejercicio.entity";
import { PlanNutricion } from "../entities/plan-nutricion.entity";

@Injectable()
export class NotificacionesService {
  constructor(
    @InjectRepository(Notificacion)
    private readonly notificacionRepository: Repository<Notificacion>,
    @InjectRepository(PlanNutricion)
    private readonly planNutricionRepo: Repository<PlanNutricion>,
  ) {}

  async create(usuarioId: number, dto: CreateNotificacionDto) {
    const notificacion = this.notificacionRepository.create({
      usuarioId,
      ...dto,
    });
    return this.notificacionRepository.save(notificacion);
  }

  async getAll(usuarioId: number) {
    return this.notificacionRepository.find({
      where: { usuarioId },
      order: { fechaProgramada: "ASC", fechaCreacion: "DESC" },
    });
  }

  async getUnread(usuarioId: number) {
    return this.notificacionRepository.find({
      where: { usuarioId, leida: false },
      order: { fechaProgramada: "ASC", fechaCreacion: "DESC" },
    });
  }

  async getScheduled() {
    const now = new Date();
    return this.notificacionRepository.find({
      where: { leida: false, fechaProgramada: LessThanOrEqual(now) },
      order: { fechaProgramada: "ASC" },
    });
  }

  async markAsRead(id: number, usuarioId: number) {
    const notificacion = await this.notificacionRepository.findOne({ where: { id, usuarioId } });
    if (!notificacion) throw new NotFoundException("Notificación no encontrada");
    notificacion.leida = true;
    return this.notificacionRepository.save(notificacion);
  }

  async delete(id: number, usuarioId: number) {
    const notificacion = await this.notificacionRepository.findOne({ where: { id, usuarioId } });
    if (!notificacion) throw new NotFoundException("Notificación no encontrada");
    return this.notificacionRepository.remove(notificacion);
  }

  async crearNotificacionPlanCreado(usuarioId: number, tipo: string, nombrePlan: string) {
    const notificacion = this.notificacionRepository.create({
      usuarioId,
      tipo: tipo as any,
      titulo: `${tipo === 'ejercicio' ? 'Plan de Ejercicio' : 'Plan de Nutrición'} Creado`,
      mensaje: `Tu plan "${nombrePlan}" ha sido creado exitosamente. ¡Comienza a trabajar en tus metas!`,
      leida: false,
    });
    return this.notificacionRepository.save(notificacion);
  }

  async crearRecordatorioEjercicio(usuarioId: number, plan: PlanEjercicio) {
    const notificacion = this.notificacionRepository.create({
      usuarioId,
      tipo: 'ejercicio' as any,
      titulo: 'Recordatorio de Rutina',
      mensaje: `Es hora de realizar tu rutina: ${plan.nombre}. ${plan.duracionMinutos ? `Duración: ${plan.duracionMinutos} minutos.` : ''}`,
      leida: false,
      fechaProgramada: new Date(Date.now() + 2 * 60 * 1000), 
    });
    return this.notificacionRepository.save(notificacion);
  }

  async crearRecordatorioNutricion(usuarioId: number, plan: PlanNutricion) {
    const notificacion = this.notificacionRepository.create({
      usuarioId,
      tipo: 'nutricion' as any,
      titulo: 'Recordatorio de Comida',
      mensaje: `Es hora de seguir tu plan nutricional: ${plan.nombre}. ¡Mantén tu alimentación saludable!`,
      leida: false,
      fechaProgramada: new Date(Date.now() + 2 * 60 * 1000), 
    });
    return this.notificacionRepository.save(notificacion);
  }

  async getRecentNotifications(usuarioId: number, horas: number = 24) {
    const fecha = new Date();
    fecha.setHours(fecha.getHours() - horas);

    return this.notificacionRepository.find({
      where: {
        usuarioId,
        fechaCreacion: MoreThanOrEqual(fecha)
      },
      order: { fechaCreacion: 'DESC' },
      take: 50
    });
  }
}