import { IsEmail, IsNotEmpty, IsString, MinLength, MaxLength } from "class-validator"

export class RegisterDto {
  @IsNotEmpty({ message: "El nombre es requerido" })
  @IsString({ message: "El nombre debe ser una cadena de texto" })
  @MaxLength(100, { message: "El nombre no puede exceder 100 caracteres" })
  nombre: string

  @IsNotEmpty({ message: "Los apellidos son requeridos" })
  @IsString({ message: "Los apellidos deben ser una cadena de texto" })
  @MaxLength(100, { message: "Los apellidos no pueden exceder 100 caracteres" })
  apellidos: string

  @IsNotEmpty({ message: "El email es requerido" })
  @IsEmail({}, { message: "Debe ser un email válido" })
  @MaxLength(255, { message: "El email no puede exceder 255 caracteres" })
  email: string

  @IsNotEmpty({ message: "La contraseña es requerida" })
  @IsString({ message: "La contraseña debe ser una cadena de texto" })
  @MinLength(6, { message: "La contraseña debe tener al menos 6 caracteres" })
  @MaxLength(255, { message: "La contraseña no puede exceder 255 caracteres" })
  password: string
}
