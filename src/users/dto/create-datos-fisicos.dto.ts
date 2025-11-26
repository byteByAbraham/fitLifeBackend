import { IsNotEmpty } from "class-validator"
import { BaseDatosFisicosDto } from "./base-datos-fisicos.dto"
import { Sexo, NivelActividad } from "../../entities/datos-fisicos.entity"

export class CreateDatosFisicosDto extends BaseDatosFisicosDto {
  @IsNotEmpty({ message: "La edad es requerida" })
  edad!: number

  @IsNotEmpty({ message: "El sexo es requerido" })
  sexo!: Sexo

  @IsNotEmpty({ message: "El peso es requerido" })
  peso!: number

  @IsNotEmpty({ message: "La altura es requerida" })
  altura!: number

  @IsNotEmpty({ message: "El nivel de actividad es requerido" })
  nivelActividad!: NivelActividad
}