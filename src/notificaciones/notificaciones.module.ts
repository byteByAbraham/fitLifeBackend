import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Notificacion } from "../entities/notificacion.entity";
import { PlanEjercicio } from "../entities/plan-ejercicio.entity";
import { NotificacionesService } from "./notificaciones.service";
import { NotificacionesController } from "./notificaciones.controller";
import { NotificacionesScheduler } from "./notificaciones.scheduler";
import { PlanNutricion } from "../entities/plan-nutricion.entity";
import { NotificacionServiceObserver } from "./observers/notificacion-service.observer";
import { StatsServiceObserver } from "./observers/stats-service.observer";
import { CommunityFeedObserver } from "./observers/community-feed.observer";

@Module({
  imports: [
    TypeOrmModule.forFeature([Notificacion, PlanEjercicio, PlanNutricion])
  ],
  controllers: [NotificacionesController],
  providers: [
    NotificacionesService, 
    NotificacionesScheduler,
    // Observers
    NotificacionServiceObserver,
    StatsServiceObserver,
    CommunityFeedObserver,
  ],
  exports: [NotificacionesService]
})
export class NotificacionesModule {}