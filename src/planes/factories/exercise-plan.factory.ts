import { CreatePlanEjercicioDto } from "../dto/create-plan-ejercicio.dto";
import { Experiencia } from "../../entities/datos-fisicos.entity";

export abstract class ExercisePlanFactory {
  abstract crearPlan(datosFisicos: any): CreatePlanEjercicioDto;
  
  generarPlan(datosFisicos: any): CreatePlanEjercicioDto {
    this.validarDatosFisicos(datosFisicos);
    return this.crearPlan(datosFisicos);
  }

  protected validarDatosFisicos(datosFisicos: any): void {
    if (!datosFisicos.experiencia) {
      throw new Error("Se requiere nivel de experiencia para generar plan");
    }
  }

  protected calcularDuracion(experiencia: Experiencia): number {
    const duraciones = {
      [Experiencia.PRINCIPIANTE]: 45,
      [Experiencia.INTERMEDIO]: 60,
      [Experiencia.AVANZADO]: 75
    };
    return duraciones[experiencia] || 60;
  }
}

export class MaratonPlanFactory extends ExercisePlanFactory {
  crearPlan(datosFisicos: any): CreatePlanEjercicioDto {
    const duracion = this.calcularDuracion(datosFisicos.experiencia);
    return {
      nombre: `Plan Maratón - ${datosFisicos.experiencia}`,
      descripcion: "Plan de entrenamiento progresivo para preparar una maratón",
      duracionMinutos: duracion,
      nivelDificultad: datosFisicos.experiencia,
      ejercicios: this.generarSesionesMaraton(datosFisicos.experiencia, duracion)
    };
  }

  private generarSesionesMaraton(experiencia: Experiencia, duracion: number): any[] {
    const sesiones = {
      [Experiencia.PRINCIPIANTE]: [
        {
          nombre: "Correr suave",
          series: 1,
          repeticiones: 1,
          duracion: 30,
          descanso: 60,
          notas: "Mantener ritmo constante y cómodo"
        }
      ],
      [Experiencia.INTERMEDIO]: [
        {
          nombre: "Intervalos de carrera",
          series: 8,
          repeticiones: 1,
          duracion: 2,
          descanso: 1,
          notas: "2 minutos rápido, 1 minuto caminando"
        }
      ],
      [Experiencia.AVANZADO]: [
        {
          nombre: "Carrera larga",
          series: 1,
          repeticiones: 1,
          duracion: 90,
          notas: "Ritmo constante para resistencia"
        }
      ]
    };

    return sesiones[experiencia] || sesiones[Experiencia.PRINCIPIANTE];
  }
}

export class MusculacionPlanFactory extends ExercisePlanFactory {
  crearPlan(datosFisicos: any): CreatePlanEjercicioDto {
    const duracion = this.calcularDuracion(datosFisicos.experiencia);
    return {
      nombre: `Plan Musculación - ${datosFisicos.experiencia}`,
      descripcion: "Plan de fuerza e hipertrofia muscular",
      duracionMinutos: duracion,
      nivelDificultad: datosFisicos.experiencia,
      ejercicios: this.generarSesionesMusculacion(datosFisicos.experiencia)
    };
  }

  private generarSesionesMusculacion(experiencia: Experiencia): any[] {
    const sesiones = {
      [Experiencia.PRINCIPIANTE]: [
        {
          nombre: "Sentadillas",
          series: 3,
          repeticiones: 12,
          descanso: 60,
          notas: "Mantener espalda recta"
        }
      ],
      [Experiencia.INTERMEDIO]: [
        {
          nombre: "Press banca",
          series: 4,
          repeticiones: 8,
          descanso: 90,
          notas: "Controlar el movimiento"
        }
      ],
      [Experiencia.AVANZADO]: [
        {
          nombre: "Sentadillas profundas",
          series: 5,
          repeticiones: 5,
          descanso: 120,
          notas: "Bajar hasta donde la movilidad permita"
        }
      ]
    };

    return sesiones[experiencia] || sesiones[Experiencia.PRINCIPIANTE];
  }
}

export class DefinicionPlanFactory extends ExercisePlanFactory {
  crearPlan(datosFisicos: any): CreatePlanEjercicioDto {
    return {
      nombre: `Plan Definición - ${datosFisicos.experiencia}`,
      descripcion: "Plan para perder grasa manteniendo masa muscular",
      duracionMinutos: 70,
      nivelDificultad: datosFisicos.experiencia,
      ejercicios: this.generarSesionesDefinicion(datosFisicos.experiencia)
    };
  }

  private generarSesionesDefinicion(experiencia: Experiencia): any[] {
    return [
      {
        nombre: "Circuitos metabólicos",
        series: 4,
        repeticiones: 12,
        descanso: 30,
        notas: "Minimizar descanso entre ejercicios"
      }
    ];
  }
}