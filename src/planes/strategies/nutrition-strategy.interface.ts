import { CreatePlanNutricionDto } from "../dto/create-plan-nutricion.dto";

export interface INutritionStrategy {
  generarPlan(datosFisicos: any, objetivo: string): CreatePlanNutricionDto;
  calcularCaloriasDiarias(datosFisicos: any): number;
}

export class KetoNutritionStrategy implements INutritionStrategy {
  generarPlan(datosFisicos: any, objetivo: string): CreatePlanNutricionDto {
    const calorias = this.calcularCaloriasDiarias(datosFisicos);
    return {
      nombre: `Plan Keto - ${objetivo}`,
      descripcion: `Plan cetogénico alto en grasas, moderado en proteínas y bajo en carbohidratos para ${objetivo}`,
      caloriasObjetivo: calorias,
      comidas: this.generarComidasKeto(calorias, objetivo)
    };
  }

  calcularCaloriasDiarias(datosFisicos: any): number {
    let tmb = 10 * datosFisicos.peso + 6.25 * datosFisicos.altura - 5 * datosFisicos.edad;
    if (datosFisicos.sexo === 'M') tmb += 5;
    else tmb -= 161;
    
    const factorActividad = this.getFactorActividad(datosFisicos.nivelActividad);
    return Math.round(tmb * factorActividad);
  }

  private getFactorActividad(nivelActividad: string): number {
    const factores = {
      'Sedentario': 1.2,
      'Ligero': 1.375,
      'Moderado': 1.55,
      'Intenso': 1.725
    };
    return factores[nivelActividad] || 1.2;
  }

  private generarComidasKeto(calorias: number, objetivo: string): any[] {
    return [
      {
        nombre: "Desayuno Keto",
        horario: "08:00",
        alimentos: [
          { nombre: "Huevos revueltos", cantidad: "3 unidades", proteinas: 18, grasas: 15 },
          { nombre: "Aguacate", cantidad: "1/2 unidad", grasas: 15 },
          { nombre: "Aceite de coco", cantidad: "1 cucharada", grasas: 14 }
        ],
        notas: "Alto en grasas saludables, bajo en carbohidratos"
      },
      {
        nombre: "Almuerzo Keto",
        horario: "13:00", 
        alimentos: [
          { nombre: "Pechuga de pollo", cantidad: "200g", proteinas: 40, grasas: 5 },
          { nombre: "Espinacas", cantidad: "2 tazas", carbohidratos: 4 },
          { nombre: "Aceite de oliva", cantidad: "2 cucharadas", grasas: 28 }
        ],
        notas: "Proteína magra con vegetales verdes"
      }
    ];
  }
}

export class VeganaNutritionStrategy implements INutritionStrategy {
  generarPlan(datosFisicos: any, objetivo: string): CreatePlanNutricionDto {
    const calorias = this.calcularCaloriasDiarias(datosFisicos);
    return {
      nombre: `Plan Vegano - ${objetivo}`,
      descripcion: `Plan 100% basado en alimentos de origen vegetal para ${objetivo}`,
      caloriasObjetivo: calorias,
      comidas: this.generarComidasVeganas(calorias, objetivo)
    };
  }

  calcularCaloriasDiarias(datosFisicos: any): number {
    let tmb = 10 * datosFisicos.peso + 6.25 * datosFisicos.altura - 5 * datosFisicos.edad;
    if (datosFisicos.sexo === 'M') tmb += 5;
    else tmb -= 161;
    
    return Math.round(tmb * 1.3); // Factor ligeramente mayor para dieta vegana
  }

  private generarComidasVeganas(calorias: number, objetivo: string): any[] {
    return [
      {
        nombre: "Desayuno Vegano",
        horario: "08:00",
        alimentos: [
          { nombre: "Avena integral", cantidad: "50g", carbohidratos: 30, proteinas: 5 },
          { nombre: "Leche de almendras", cantidad: "200ml", proteinas: 2 },
          { nombre: "Frutos secos", cantidad: "30g", grasas: 15, proteinas: 6 }
        ],
        notas: "Fuente de fibra y grasas saludables"
      },
      {
        nombre: "Almuerzo Vegano",
        horario: "13:00",
        alimentos: [
          { nombre: "Lentejas", cantidad: "150g", proteinas: 12, carbohidratos: 20 },
          { nombre: "Quinoa", cantidad: "100g", proteinas: 4, carbohidratos: 21 },
          { nombre: "Vegetales mixtos", cantidad: "2 tazas", carbohidratos: 10 }
        ],
        notas: "Combinación completa de proteínas vegetales"
      }
    ];
  }
}

export class BalanceadaNutritionStrategy implements INutritionStrategy {
  generarPlan(datosFisicos: any, objetivo: string): CreatePlanNutricionDto {
    const calorias = this.calcularCaloriasDiarias(datosFisicos);
    return {
      nombre: `Plan Balanceado - ${objetivo}`,
      descripcion: `Plan equilibrado con todos los grupos alimenticios para ${objetivo}`,
      caloriasObjetivo: calorias,
      comidas: this.generarComidasBalanceadas(calorias, objetivo)
    };
  }

  calcularCaloriasDiarias(datosFisicos: any): number {
    let tmb = 10 * datosFisicos.peso + 6.25 * datosFisicos.altura - 5 * datosFisicos.edad;
    if (datosFisicos.sexo === 'M') tmb += 5;
    else tmb -= 161;
    
    const factorActividad = this.getFactorActividad(datosFisicos.nivelActividad);
    return Math.round(tmb * factorActividad);
  }

  private getFactorActividad(nivelActividad: string): number {
    const factores = {
      'Sedentario': 1.2,
      'Ligero': 1.375,
      'Moderado': 1.55,
      'Intenso': 1.725
    };
    return factores[nivelActividad] || 1.2;
  }

  private generarComidasBalanceadas(calorias: number, objetivo: string): any[] {
    return [
      {
        nombre: "Desayuno Balanceado",
        horario: "08:00",
        alimentos: [
          { nombre: "Huevos", cantidad: "2 unidades", proteinas: 12, grasas: 10 },
          { nombre: "Pan integral", cantidad: "2 rebanadas", carbohidratos: 30 },
          { nombre: "Fruta", cantidad: "1 unidad", carbohidratos: 15 }
        ],
        notas: "Equilibrio entre proteínas, carbohidratos y grasas"
      },
      {
        nombre: "Almuerzo Balanceado", 
        horario: "13:00",
        alimentos: [
          { nombre: "Pescado", cantidad: "150g", proteinas: 30, grasas: 5 },
          { nombre: "Arroz integral", cantidad: "100g", carbohidratos: 25 },
          { nombre: "Ensalada verde", cantidad: "2 tazas", carbohidratos: 8 }
        ],
        notas: "Proteína magra con carbohidratos complejos"
      }
    ];
  }
}