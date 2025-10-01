import { IsString, IsNotEmpty, IsUUID } from "class-validator"

export class VerifyEmailDto {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  token: string
}
