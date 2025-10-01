import { IsNotEmpty, IsString, IsEnum, IsOptional, IsDate } from "class-validator";
import { TipoNotificacion } from "../../entities/notificacion.entity";

export class CreateNotificacionDto {
  @IsNotEmpty()
  @IsEnum(TipoNotificacion)
  tipo: TipoNotificacion;

  @IsNotEmpty()
  @IsString()
  titulo: string;

  @IsNotEmpty()
  @IsString()
  mensaje: string;

  @IsOptional()
  @IsDate()
  fechaProgramada?: Date;
}
