import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { NotificacionesService } from "./notificaciones.service";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, MoreThanOrEqual } from "typeorm";
import { PlanEjercicio } from "../entities/plan-ejercicio.entity";
import { PlanNutricion } from "../entities/plan-nutricion.entity";

@Injectable()
export class NotificacionesScheduler {
  private readonly logger = new Logger(NotificacionesScheduler.name);

  constructor(
    private readonly notificacionesService: NotificacionesService,
    @InjectRepository(PlanEjercicio)
    private readonly planEjercicioRepo: Repository<PlanEjercicio>,
    @InjectRepository(PlanNutricion)
    private readonly planNutricionRepo: Repository<PlanNutricion>,
  ) {}

  @Cron(CronExpression.EVERY_30_SECONDS)
  async handleScheduledNotifications() {
    try {
      const notifications = await this.notificacionesService.getScheduled();
      
      for (const notification of notifications) {
        this.logger.log(`📨 NOTIFICACIÓN ENVIADA: ${notification.titulo} para usuario ${notification.usuarioId}`);
        await this.notificacionesService.markAsRead(notification.id, notification.usuarioId);
      }
    } catch (error) {
      this.logger.error(`Error en scheduler: ${error.message}`);
    }
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async handleDailyExerciseReminders() {
    try {
      this.logger.log('🔄 Ejecutando recordatorios diarios de ejercicio...');
      
      const planesActivos = await this.planEjercicioRepo.find({
        where: { activo: true },
        relations: ['usuario']
      });

      for (const plan of planesActivos) {
        await this.notificacionesService.create(plan.usuarioId, {
          tipo: 'ejercicio' as any,
          titulo: 'Recordatorio Diario de Ejercicio',
          mensaje: `¡Buenos días! No olvides tu rutina ${plan.nombre}. Tiempo estimado: ${plan.duracionMinutos} minutos.`,
          fechaProgramada: new Date()
        });
      }

      this.logger.log(`✅ Se crearon ${planesActivos.length} recordatorios de ejercicio`);
    } catch (error) {
      this.logger.error(`Error en recordatorios diarios: ${error.message}`);
    }
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async handleDailyNutritionReminders() {
    try {
      this.logger.log('🔄 Ejecutando recordatorios diarios de nutrición...');
      
      const planesNutricionActivos = await this.planNutricionRepo.find({
        where: { activo: true },
        relations: ['usuario']
      });

      for (const plan of planesNutricionActivos) {
        await this.notificacionesService.create(plan.usuarioId, {
          tipo: 'nutricion' as any,
          titulo: 'Recordatorio de Nutrición',
          mensaje: `¡No olvides seguir tu plan nutricional "${plan.nombre}" hoy!`,
          fechaProgramada: new Date()
        });
      }

      this.logger.log(`✅ Se crearon ${planesNutricionActivos.length} recordatorios de nutrición`);
    } catch (error) {
      this.logger.error(`Error en recordatorios de nutrición: ${error.message}`);
    }
  }

  @Cron('*/2 * * * *') 
  async handleInactivePlanReminders() {
    try {
      this.logger.log('🔄 Buscando planes inactivos...');
      
      const dosMinutosAtras = new Date();
      dosMinutosAtras.setMinutes(dosMinutosAtras.getMinutes() - 2);

      const planesInactivos = await this.planEjercicioRepo.find({
        where: { 
          activo: true,
          fechaActualizacion: MoreThanOrEqual(dosMinutosAtras) 
        },
        relations: ['usuario']
      });

      for (const plan of planesInactivos) {
        await this.notificacionesService.create(plan.usuarioId, {
          tipo: 'meta' as any,
          titulo: '¿Continuamos con tu plan?',
          mensaje: `Tu plan "${plan.nombre}" no se ha usado recientemente. ¿Quieres reactivarlo?`,
        });
      }

      this.logger.log(`✅ Recordatorios para ${planesInactivos.length} planes inactivos`);

    } catch (error) {
      this.logger.error(`Error en recordatorios de planes inactivos: ${error.message}`);
    }
  }
}