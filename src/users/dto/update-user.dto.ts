import { IsEmail, IsOptional, IsString, MaxLength } from "class-validator"

export class UpdateUserDto {
  @IsOptional()
  @IsString({ message: "El nombre debe ser una cadena de texto" })
  @MaxLength(100, { message: "El nombre no puede exceder 100 caracteres" })
  nombre?: string

  @IsOptional()
  @IsString({ message: "Los apellidos deben ser una cadena de texto" })
  @MaxLength(100, { message: "Los apellidos no pueden exceder 100 caracteres" })
  apellidos?: string

  @IsOptional()
  @IsEmail({}, { message: "Debe ser un email válido" })
  @MaxLength(255, { message: "El email no puede exceder 255 caracteres" })
  email?: string
}
