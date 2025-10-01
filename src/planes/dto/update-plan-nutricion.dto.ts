import { IsOptional, IsString, IsArray, IsNumber, IsBoolean, MaxLength, Min, Max } from "class-validator"

export class UpdatePlanNutricionDto {
  @IsOptional()
  @IsString({ message: "El nombre debe ser una cadena de texto" })
  @MaxLength(200, { message: "El nombre no puede exceder 200 caracteres" })
  nombre?: string

  @IsOptional()
  @IsString({ message: "La descripción debe ser una cadena de texto" })
  descripcion?: string

  @IsOptional()
  @IsArray({ message: "Las comidas deben ser un arreglo" })
  comidas?: Array<{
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

  @IsOptional()
  @IsBoolean({ message: "Activo debe ser un valor booleano" })
  activo?: boolean
}
