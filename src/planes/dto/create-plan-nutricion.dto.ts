import { IsNotEmpty, IsString, IsArray, IsOptional, IsNumber, MaxLength, Min, Max } from "class-validator"

export class CreatePlanNutricionDto {
  @IsNotEmpty({ message: "El nombre del plan es requerido" })
  @IsString({ message: "El nombre debe ser una cadena de texto" })
  @MaxLength(200, { message: "El nombre no puede exceder 200 caracteres" })
  nombre: string

  @IsOptional()
  @IsString({ message: "La descripción debe ser una cadena de texto" })
  descripcion?: string

  @IsNotEmpty({ message: "Las comidas son requeridas" })
  @IsArray({ message: "Las comidas deben ser un arreglo" })
  comidas: Array<{
    nombre: string
    horario?: string
    alimentos: Array<{
      nombre: string
      cantidad?: string
      calorias?: number
      proteinas?: number
      carbohidratos?: number
      grasas?: number
    }>
    notas?: string
  }>

  @IsOptional()
  @IsNumber({}, { message: "Las calorías objetivo deben ser un número" })
  @Min(800, { message: "Las calorías mínimas son 800" })
  @Max(5000, { message: "Las calorías máximas son 5000" })
  caloriasObjetivo?: number
}
