import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { UsersService } from "./users.service"
import { UsersController } from "./users.controller"
import { Usuario } from "../entities/usuario.entity"
import { DatosFisicos } from "../entities/datos-fisicos.entity"
import { DatosFisicosService } from "./services/datos-fisicos.service"

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, DatosFisicos])],
  controllers: [UsersController],
  providers: [UsersService, DatosFisicosService],
  exports: [UsersService],
})
export class UsersModule {}