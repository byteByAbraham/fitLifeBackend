import { IsNotEmpty, IsNumber, IsEnum, IsOptional, IsString, Min, Max, IsPositive } from "class-validator"
import { Sexo, NivelActividad, Experiencia } from "../../entities/datos-fisicos.entity"

export class CreateDatosFisicosDto {
  @IsNotEmpty({ message: "La edad es requerida" })
  @IsNumber({}, { message: "La edad debe ser un número" })
  @Min(13, { message: "La edad mínima es 13 años" })
  @Max(120, { message: "La edad máxima es 120 años" })
  edad: number

  @IsNotEmpty({ message: "El sexo es requerido" })
  @IsEnum(Sexo, { message: "El sexo debe ser M, F o Otro" })
  sexo: Sexo

  @IsNotEmpty({ message: "El peso es requerido" })
  @IsNumber({}, { message: "El peso debe ser un número" })
  @IsPositive({ message: "El peso debe ser positivo" })
  @Min(20, { message: "El peso mínimo es 20 kg" })
  @Max(500, { message: "El peso máximo es 500 kg" })
  peso: number

  @IsNotEmpty({ message: "La altura es requerida" })
  @IsNumber({}, { message: "La altura debe ser un número" })
  @IsPositive({ message: "La altura debe ser positiva" })
  @Min(100, { message: "La altura mínima es 100 cm" })
  @Max(250, { message: "La altura máxima es 250 cm" })
  altura: number

  @IsNotEmpty({ message: "El nivel de actividad es requerido" })
  @IsEnum(NivelActividad, {
    message: "El nivel de actividad debe ser Sedentario, Ligero, Moderado o Intenso",
  })
  nivelActividad: NivelActividad

  @IsOptional()
  @IsString({ message: "El objetivo debe ser una cadena de texto" })
  objetivo?: string

  @IsOptional()
  @IsEnum(Experiencia, {
    message: "La experiencia debe ser Principiante, Intermedio o Avanzado",
  })
  experiencia?: Experiencia

  @IsOptional()
  @IsString({ message: "Las limitaciones deben ser una cadena de texto" })
  limitaciones?: string
}
