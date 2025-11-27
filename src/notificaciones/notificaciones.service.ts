import { Injectable, NotFoundException, OnModuleInit } from "@nestjs/common";
import { LessThanOrEqual, Repository, MoreThanOrEqual } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Notificacion } from "../entities/notificacion.entity";
import { CreateNotificacionDto } from "./dto/create-notificacion.dto";
import { PlanEjercicio } from "../entities/plan-ejercicio.entity";
import { PlanNutricion } from "../entities/plan-nutricion.entity";
import { INotificacionObserver } from "./observers/notificacion-observer.interface";
import { NotificacionServiceObserver } from "./observers/notificacion-service.observer";
import { StatsServiceObserver } from "./observers/stats-service.observer";
import { CommunityFeedObserver } from "./observers/community-feed.observer";

@Injectable()
export class NotificacionesService implements OnModuleInit {
  private observers: INotificacionObserver[] = [];

  constructor(
    @InjectRepository(Notificacion)
    private readonly notificacionRepository: Repository<Notificacion>,
    @InjectRepository(PlanNutricion)
    private readonly planNutricionRepo: Repository<PlanNutricion>,
    private readonly notificacionObserver: NotificacionServiceObserver,
    private readonly statsObserver: StatsServiceObserver,
    private readonly communityObserver: CommunityFeedObserver,
  ) {}

  onModuleInit() {
    // Registrar todos los observadores
    this.registrarObservador(this.notificacionObserver);
    this.registrarObservador(this.statsObserver);
    this.registrarObservador(this.communityObserver);
  }

  // PATRÓN OBSERVER - Métodos para gestionar observadores
  registrarObservador(observer: INotificacionObserver): void {
    this.observers.push(observer);
    console.log(`👀 Observador registrado: ${observer.constructor.name}`);
  }

  removerObservador(observer: INotificacionObserver): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }

  private async notificarObservadores(usuarioId: number, tipo: string, mensaje: string, datos?: any): Promise<void> {
    console.log(`🔔 Notificando a ${this.observers.length} observadores: ${tipo}`);
    
    const promesas = this.observers.map(observer =>
      observer.actualizar(usuarioId, tipo, mensaje, datos).catch(error =>
        console.error(`Error en observador ${observer.constructor.name}:`, error)
      )
    );
    
    await Promise.all(promesas);
  }

  // MÉTODOS EXISTENTES MODIFICADOS para usar Observer Pattern
  async crearNotificacionPlanCreado(usuarioId: number, tipo: string, nombrePlan: string) {
    const mensaje = `Tu plan "${nombrePlan}" ha sido creado exitosamente. ¡Comienza a trabajar en tus metas!`;
    
    // Notificar a todos los observadores
    await this.notificarObservadores(usuarioId, 'plan_creado', mensaje, { nombrePlan, tipo });
    
    // Mantener funcionalidad existente
    const notificacion = this.notificacionRepository.create({
      usuarioId,
      tipo: tipo as any,
      titulo: `${tipo === 'ejercicio' ? 'Plan de Ejercicio' : 'Plan de Nutrición'} Creado`,
      mensaje,
      leida: false,
    });
    return this.notificacionRepository.save(notificacion);
  }

  async notificarMetaCompletada(usuarioId: number, nombreMeta: string, puntos: number = 0) {
    const mensaje = `🎉 ¡Felicidades! Has completado la meta "${nombreMeta}". ${puntos > 0 ? `+${puntos} puntos ganados.` : ''}`;
    
    await this.notificarObservadores(usuarioId, 'meta_completada', mensaje, {
      nombreMeta,
      puntos,
      fechaCompletada: new Date()
    });

    console.log(`🏆 Meta completada notificada: ${nombreMeta}`);
  }

  async notificarNuevoLogro(usuarioId: number, nombreLogro: string, descripcion: string) {
    const mensaje = `🏆 ¡Nuevo logro desbloqueado! ${nombreLogro}: ${descripcion}`;
    
    await this.notificarObservadores(usuarioId, 'logro', mensaje, {
      nombreLogro,
      descripcion,
      fechaDesbloqueo: new Date()
    });
  }

  // MÉTODOS NUEVOS para diferentes tipos de notificaciones
  async notificarRecordatorioPersonalizado(usuarioId: number, titulo: string, mensaje: string) {
    await this.notificarObservadores(usuarioId, 'recordatorio', mensaje, { titulo });
  }

  async notificarEstadisticaActualizada(usuarioId: number, estadistica: string, valor: any) {
    const mensaje = `📊 Tu ${estadistica} se ha actualizado: ${valor}`;
    await this.notificarObservadores(usuarioId, 'estadistica', mensaje, { estadistica, valor });
  }

  // MÉTODOS EXISTENTES (se mantienen igual)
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