import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from "@nestjs/common";
import { NotificacionesService } from "./notificaciones.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { User } from "../auth/decorators/user.decorator";
import { CreateNotificacionDto } from "./dto/create-notificacion.dto";
import { UpdateNotificacionDto } from "./dto/update-notificacion.dto";

@Controller("notifications")
@UseGuards(JwtAuthGuard)
export class NotificacionesController {
  constructor(private readonly notificacionesService: NotificacionesService) {}

  @Post()
  create(@Body() dto: CreateNotificacionDto, @User('sub') userId: number) {
    return this.notificacionesService.create(userId, dto);
  }

  @Get()
  getAll(@User('sub') userId: number) {
    return this.notificacionesService.getAll(userId);
  }

  @Get("unread")
  getUnread(@User('sub') userId: number) {
    return this.notificacionesService.getUnread(userId);
  }

  @Put(":id/read")
  markAsRead(@Param("id") id: number, @User('sub') userId: number) {
    return this.notificacionesService.markAsRead(id, userId);
  }

  @Delete(":id")
  delete(@Param("id") id: number, @User('sub') userId: number) {
    return this.notificacionesService.delete(id, userId);
  }
}
