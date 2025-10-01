import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PlanEjercicio } from "../entities/plan-ejercicio.entity";
import { PlanNutricion } from "../entities/plan-nutricion.entity";
import { Usuario } from "../entities/usuario.entity";
import { DatosFisicos } from "../entities/datos-fisicos.entity";
import { PlansService } from "./planes.service";
import { PlansController } from "./planes.controller";
import { NotificacionesModule } from "../notificaciones/notificaciones.module";

@Module({
  imports: [
    TypeOrmModule.forFeature([PlanEjercicio, PlanNutricion, Usuario, DatosFisicos]),
    NotificacionesModule
  ],
  controllers: [PlansController],
  providers: [PlansService],
  exports: [PlansService]
})
export class PlansModule {}

