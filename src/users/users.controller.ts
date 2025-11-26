import { Controller, Get, Post, Put, Delete, Body, UseGuards, Req } from "@nestjs/common"
import { UsersService } from "./users.service"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import { UpdateUserDto } from "./dto/update-user.dto"
import { CreateDatosFisicosDto } from "./dto/create-datos-fisicos.dto"
import { UpdateDatosFisicosDto } from "./dto/update-datos-fisicos.dto"
import { DatosFisicosService } from "./services/datos-fisicos.service"

@Controller("users")
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(
    private usersService: UsersService,
    private datosFisicosService: DatosFisicosService
  ) {}

  @Get("profile")
  async getProfile(@Req() req) {
    return this.usersService.getCompleteProfile(req.user.sub)
  }

  @Put("profile")
  async updateProfile(@Req() req, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.updateUser(req.user.sub, updateUserDto)
  }

  @Post("datos-fisicos")
  async createDatosFisicos(@Req() req, @Body() createDatosFisicosDto: CreateDatosFisicosDto) {
    return this.datosFisicosService.createDatosFisicos(req.user.sub, createDatosFisicosDto)
  }

  @Get("datos-fisicos")
  async getDatosFisicos(@Req() req) {
    return this.usersService.getDatosFisicos(req.user.sub)
  }

  @Put("datos-fisicos")
  async updateDatosFisicos(@Req() req, @Body() updateDatosFisicosDto: UpdateDatosFisicosDto) {
    return this.usersService.updateDatosFisicos(req.user.sub, updateDatosFisicosDto)
  }

  @Delete("profile")
  async deleteProfile(@Req() req) {
    return this.usersService.deleteUser(req.user.sub)
  }

  @Get("datos-fisicos/imc")
  async getIMC(@Req() req) {
    const imc = await this.datosFisicosService.calcularIMC(req.user.sub)
    return { imc }
  }

  @Get("test")
  getTest() {
    return {
      message: "Users module is working!",
      timestamp: new Date().toISOString(),
    }
  }
}