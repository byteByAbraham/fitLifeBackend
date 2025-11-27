import { Module } from "@nestjs/common"
import { ConfigModule } from "@nestjs/config"
import { TypeOrmModule } from "@nestjs/typeorm"
import { AppController } from "./app.controller"
import { AppService } from "./app.service"
import { Usuario } from "./entities/usuario.entity"
import { DatosFisicos } from "./entities/datos-fisicos.entity"
import { AuthModule } from "./auth/auth.module"
import { UsersModule } from "./users/users.module"
import { EmailModule } from './email/email.module';
import { VerificationToken } from "./entities/verification-token.entity"
import { PlansModule } from './planes/planes.module';
import { PlanEjercicio } from "./entities/plan-ejercicio.entity"
import { PlanNutricion } from "./entities/plan-nutricion.entity"
import { NotificacionesModule } from './notificaciones/notificaciones.module';
import { Notificacion } from "./entities/notificacion.entity"
import { ScheduleModule } from "@nestjs/schedule"
import { WearableModule } from './wearable/wearable.module';
import { UserWearableToken } from "./entities/UserWearableToken"


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
     ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: "mysql",
      host: process.env.DB_HOST || "localhost",
      port: Number.parseInt(process.env.DB_PORT ?? "3306"),
      username: process.env.DB_USERNAME || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "fitlife_db",
      entities: [Usuario, VerificationToken, DatosFisicos, PlanEjercicio, PlanNutricion, Notificacion, UserWearableToken],
      synchronize: process.env.NODE_ENV !== "production",
      logging: process.env.NODE_ENV === "development",
     
    }),

    AuthModule,
    UsersModule,
    EmailModule,
    PlansModule,
    NotificacionesModule,
    WearableModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}