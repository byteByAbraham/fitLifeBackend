import { IsEmail, IsNotEmpty, IsString } from "class-validator"

export class LoginDto {
  @IsNotEmpty({ message: "El email es requerido" })
  @IsEmail({}, { message: "Debe ser un email válido" })
  email: string

  @IsNotEmpty({ message: "La contraseña es requerida" })
  @IsString({ message: "La contraseña debe ser una cadena de texto" })
  password: string
}


