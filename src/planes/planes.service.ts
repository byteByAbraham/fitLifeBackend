import { Injectable, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { PlanEjercicio } from "../entities/plan-ejercicio.entity";
import { PlanNutricion } from "../entities/plan-nutricion.entity";
import { Usuario } from "../entities/usuario.entity";
import { DatosFisicos } from "../entities/datos-fisicos.entity";
import { CreatePlanEjercicioDto } from "./dto/create-plan-ejercicio.dto";
import { UpdatePlanEjercicioDto } from "./dto/update-plan-ejercicio.dto";
import { CreatePlanNutricionDto } from "./dto/create-plan-nutricion.dto";
import { UpdatePlanNutricionDto } from "./dto/update-plan-nutricion.dto";
import { NotificacionesService } from "../notificaciones/notificaciones.service";
import { 
  KetoNutritionStrategy,
  VeganaNutritionStrategy, 
  BalanceadaNutritionStrategy
} from "./strategies/nutrition-strategy.interface";
import { 
  ExercisePlanFactory,
  MaratonPlanFactory,
  MusculacionPlanFactory,
  DefinicionPlanFactory
} from "./factories/exercise-plan.factory";

@Injectable()
export class PlansService {
  constructor(
    @InjectRepository(PlanEjercicio)
    private readonly planEjercicioRepo: Repository<PlanEjercicio>,
    @InjectRepository(PlanNutricion)
    private readonly planNutricionRepo: Repository<PlanNutricion>,
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,
    @InjectRepository(DatosFisicos)
    private readonly datosFisicosRepo: Repository<DatosFisicos>,
    private readonly notificacionesService: NotificacionesService
  ) {}

  async getUserPhysicalData(userId: number) {
    const datos = await this.datosFisicosRepo.findOne({ 
      where: { usuarioId: userId } 
    });
    if (!datos) {
      throw new NotFoundException("Datos físicos no encontrados. Complete su perfil primero.");
    }
    return { 
      message: "Datos físicos obtenidos como referencia", 
      datosFisicos: datos 
    };
  }

  // STRATEGY PATTERN para nutrición
  private getNutritionStrategy(tipo: string) {
    const strategies = {
      'keto': new KetoNutritionStrategy(),
      'vegana': new VeganaNutritionStrategy(),
      'balanceada': new BalanceadaNutritionStrategy()
    };
    return strategies[tipo] || new BalanceadaNutritionStrategy();
  }

  // FACTORY METHOD para ejercicios
  private getExerciseFactory(tipo: string) {
    const factories = {
      'maraton': new MaratonPlanFactory(),
      'musculacion': new MusculacionPlanFactory(),
      'definicion': new DefinicionPlanFactory()
    };
    return factories[tipo] || new MusculacionPlanFactory();
  }

  // MÉTODO NUEVO: Generar plan nutricional automático con Strategy
  async generarPlanNutricionAutomatico(
    userId: number, 
    tipoDieta: string, 
    objetivo: string
  ) {
    const datosFisicos = await this.getUserPhysicalData(userId);
    const strategy = this.getNutritionStrategy(tipoDieta);
    
    const planDto = strategy.generarPlan(datosFisicos.datosFisicos, objetivo);
    
    return this.createPlanNutricion(userId, planDto);
  }

  // MÉTODO NUEVO: Generar plan ejercicio automático con Factory
  async generarPlanEjercicioAutomatico(
    userId: number, 
    tipoPlan: string
  ) {
    const datosFisicos = await this.getUserPhysicalData(userId);
    const factory = this.getExerciseFactory(tipoPlan);
    
    const planDto = factory.generarPlan(datosFisicos.datosFisicos);
    
    return this.createPlanEjercicio(userId, planDto);
  }

  private async verifyUser(userId: number) {
    const user = await this.usuarioRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException("Usuario no encontrado");
    return user;
  }

  async createPlanEjercicio(userId: number, dto: CreatePlanEjercicioDto) {
    await this.verifyUser(userId);
    const plan = this.planEjercicioRepo.create({ ...dto, usuarioId: userId });
    const saved = await this.planEjercicioRepo.save(plan);

    await this.notificacionesService.crearNotificacionPlanCreado(
      userId, 
      'ejercicio', 
      saved.nombre
    );

    await this.notificacionesService.crearRecordatorioEjercicio(userId, saved);

    return { message: "Plan de ejercicio creado exitosamente", plan: saved };
  }

  async getPlanesEjercicio(userId: number) {
    const planes = await this.planEjercicioRepo.find({ where: { usuarioId: userId }, order: { fechaCreacion: "DESC" } });
    return { message: "Planes de ejercicio obtenidos exitosamente", planes };
  }

  async getPlanEjercicioById(userId: number, planId: number) {
    const plan = await this.planEjercicioRepo.findOne({ where: { id: planId, usuarioId: userId } });
    if (!plan) throw new NotFoundException("Plan de ejercicio no encontrado");
    return { message: "Plan de ejercicio obtenido exitosamente", plan };
  }

  async updatePlanEjercicio(userId: number, planId: number, dto: UpdatePlanEjercicioDto) {
    const plan = await this.planEjercicioRepo.findOne({ where: { id: planId, usuarioId: userId } });
    if (!plan) throw new NotFoundException("Plan de ejercicio no encontrado");
    Object.assign(plan, dto);
    const updated = await this.planEjercicioRepo.save(plan);
    return { message: "Plan de ejercicio actualizado exitosamente", plan: updated };
  }

  async deletePlanEjercicio(userId: number, planId: number) {
    const plan = await this.planEjercicioRepo.findOne({ where: { id: planId, usuarioId: userId } });
    if (!plan) throw new NotFoundException("Plan de ejercicio no encontrado");
    await this.planEjercicioRepo.remove(plan);
    return { message: "Plan de ejercicio eliminado exitosamente" };
  }

  async createPlanNutricion(userId: number, dto: CreatePlanNutricionDto) {
    await this.verifyUser(userId);
    const plan = this.planNutricionRepo.create({ ...dto, usuarioId: userId });
    const saved = await this.planNutricionRepo.save(plan);

    await this.notificacionesService.crearNotificacionPlanCreado(
      userId, 
      'nutricion', 
      saved.nombre
    );

    await this.notificacionesService.crearRecordatorioNutricion(userId, saved);

    return { message: "Plan de nutrición creado exitosamente", plan: saved };
  }

  async getPlanesNutricion(userId: number) {
    const planes = await this.planNutricionRepo.find({ where: { usuarioId: userId }, order: { fechaCreacion: "DESC" } });
    return { message: "Planes de nutrición obtenidos exitosamente", planes };
  }

  async getPlanNutricionById(userId: number, planId: number) {
    const plan = await this.planNutricionRepo.findOne({ where: { id: planId, usuarioId: userId } });
    if (!plan) throw new NotFoundException("Plan de nutrición no encontrado");
    return { message: "Plan de nutrición obtenido exitosamente", plan };
  }

  async updatePlanNutricion(userId: number, planId: number, dto: UpdatePlanNutricionDto) {
    const plan = await this.planNutricionRepo.findOne({ where: { id: planId, usuarioId: userId } });
    if (!plan) throw new NotFoundException("Plan de nutrición no encontrado");
    Object.assign(plan, dto);
    const updated = await this.planNutricionRepo.save(plan);
    return { message: "Plan de nutrición actualizado exitosamente", plan: updated };
  }

  async deletePlanNutricion(userId: number, planId: number) {
    const plan = await this.planNutricionRepo.findOne({ where: { id: planId, usuarioId: userId } });
    if (!plan) throw new NotFoundException("Plan de nutrición no encontrado");
    await this.planNutricionRepo.remove(plan);
    return { message: "Plan de nutrición eliminado exitosamente" };
  }
}