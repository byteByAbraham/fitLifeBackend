import { IsOptional, IsString, IsArray, IsNumber, IsEnum, IsBoolean, MaxLength, Min, Max } from "class-validator"
import { Experiencia } from "../../entities/datos-fisicos.entity"

export class UpdatePlanEjercicioDto {
  @IsOptional()
  @IsString({ message: "El nombre debe ser una cadena de texto" })
  @MaxLength(200, { message: "El nombre no puede exceder 200 caracteres" })
  nombre?: string

  @IsOptional()
  @IsString({ message: "La descripción debe ser una cadena de texto" })
  descripcion?: string

  @IsOptional()
  @IsArray({ message: "Los ejercicios deben ser un arreglo" })
  ejercicios?: Array<{
    nombre: string
    series?: number
    repeticiones?: number
    peso?: number
    duracion?: number
    descanso?: number
    notas?: string
  }>

  @IsOptional()
  @IsNumber({}, { message: "La duración debe ser un número" })
  @Min(1, { message: "La duración mínima es 1 minuto" })
  @Max(300, { message: "La duración máxima es 300 minutos" })
  duracionMinutos?: number

  @IsOptional()
  @IsEnum(Experiencia, {
    message: "El nivel de dificultad debe ser Principiante, Intermedio o Avanzado",
  })
  nivelDificultad?: Experiencia

  @IsOptional()
  @IsBoolean({ message: "Activo debe ser un valor booleano" })
  activo?: boolean
}
