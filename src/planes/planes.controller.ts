import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from "@nestjs/common";
import { PlansService } from "./planes.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { User } from "../auth/decorators/user.decorator";
import { CreatePlanEjercicioDto } from "./dto/create-plan-ejercicio.dto";
import { UpdatePlanEjercicioDto } from "./dto/update-plan-ejercicio.dto";
import { CreatePlanNutricionDto } from "./dto/create-plan-nutricion.dto";
import { UpdatePlanNutricionDto } from "./dto/update-plan-nutricion.dto";

@Controller("plans")
@UseGuards(JwtAuthGuard)
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @Post("ejercicio")
  createPlanEjercicio(@Body() dto: CreatePlanEjercicioDto, @User('sub') userId: string) {
    return this.plansService.createPlanEjercicio(Number(userId), dto);
  }

  @Get("ejercicio")
  getPlanesEjercicio(@User('sub') userId: string) {
    return this.plansService.getPlanesEjercicio(Number(userId));
  }

  @Get("ejercicio/:id")
  getPlanEjercicioById(@Param("id") id: string, @User('sub') userId: string) {
    return this.plansService.getPlanEjercicioById(Number(userId), Number(id));
  }

  @Put("ejercicio/:id")
  updatePlanEjercicio(@Param("id") id: string, @Body() dto: UpdatePlanEjercicioDto, @User('sub') userId: string) {
    return this.plansService.updatePlanEjercicio(Number(userId), Number(id), dto);
  }

  @Delete("ejercicio/:id")
  deletePlanEjercicio(@Param("id") id: string, @User('sub') userId: string) {
    return this.plansService.deletePlanEjercicio(Number(userId), Number(id));
  }

  @Post("nutricion")
  createPlanNutricion(@Body() dto: CreatePlanNutricionDto, @User('sub') userId: string) {
    return this.plansService.createPlanNutricion(Number(userId), dto);
  }

  @Get("nutricion")
  getPlanesNutricion(@User('sub') userId: string) {
    return this.plansService.getPlanesNutricion(Number(userId));
  }

  @Get("nutricion/:id")
  getPlanNutricionById(@Param("id") id: string, @User('sub') userId: string) {
    return this.plansService.getPlanNutricionById(Number(userId), Number(id));
  }

  @Put("nutricion/:id")
  updatePlanNutricion(@Param("id") id: string, @Body() dto: UpdatePlanNutricionDto, @User('sub') userId: string) {
    return this.plansService.updatePlanNutricion(Number(userId), Number(id), dto);
  }

  @Delete("nutricion/:id")
  deletePlanNutricion(@Param("id") id: string, @User('sub') userId: string) {
    return this.plansService.deletePlanNutricion(Number(userId), Number(id));
  }
}
