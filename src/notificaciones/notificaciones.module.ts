import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Notificacion } from "../entities/notificacion.entity";
import { PlanEjercicio } from "../entities/plan-ejercicio.entity";
import { NotificacionesService } from "./notificaciones.service";
import { NotificacionesController } from "./notificaciones.controller";
import { NotificacionesScheduler } from "./notificaciones.scheduler";
import { PlanNutricion } from "src/entities/plan-nutricion.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([Notificacion, PlanEjercicio, PlanNutricion])
  ],
  controllers: [NotificacionesController],
  providers: [NotificacionesService, NotificacionesScheduler],
  exports: [NotificacionesService]
})
export class NotificacionesModule {}