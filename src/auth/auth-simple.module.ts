import { Module } from "@nestjs/common"
import { JwtModule } from "@nestjs/jwt"
import { PassportModule } from "@nestjs/passport"
import { TypeOrmModule } from "@nestjs/typeorm"
import { ConfigModule, ConfigService } from "@nestjs/config"
import { AuthSimpleService } from "./auth-simple.service"
import { AuthSimpleController } from "./auth-simple.controller"
import { Usuario } from "../entities/usuario.entity"
import { VerificationToken } from "../entities/verification-token.entity"
import { EmailModule } from "../email/email.module"
import { JwtStrategy } from "./strategies/jwt.strategy"
import { LocalStrategy } from "./strategies/local.strategy"

@Module({
  imports: [
    TypeOrmModule.forFeature([Usuario, VerificationToken]),
    PassportModule,
    EmailModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>("JWT_SECRET"),
        signOptions: {
          expiresIn: configService.get<string>("JWT_EXPIRES_IN"),
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthSimpleController],
  providers: [AuthSimpleService, JwtStrategy, LocalStrategy],
  exports: [AuthSimpleService],
})
export class AuthSimpleModule {}
