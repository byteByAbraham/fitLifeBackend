import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import  { Repository } from "typeorm"
import  { Usuario } from "../entities/usuario.entity"
import  { DatosFisicos } from "../entities/datos-fisicos.entity"
import  { UpdateUserDto } from "./dto/update-user.dto"
import  { CreateDatosFisicosDto } from "./dto/create-datos-fisicos.dto"
import  { UpdateDatosFisicosDto } from "./dto/update-datos-fisicos.dto"

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectRepository(DatosFisicos)
    private readonly datosFisicosRepository: Repository<DatosFisicos>
  ) {}

  async findUserById(id: number): Promise<Usuario> {
    const user = await this.usuarioRepository.findOne({
      where: { id },
      relations: ["datosFisicos"],
    })

    if (!user) {
      throw new NotFoundException("Usuario no encontrado")
    }

    return user
  }

  async updateUser(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findUserById(id)

    Object.assign(user, updateUserDto)

    const updatedUser = await this.usuarioRepository.save(user)
    const { password: _, ...userWithoutPassword } = updatedUser

    return {
      message: "Usuario actualizado exitosamente",
      user: userWithoutPassword,
    }
  }

  async createDatosFisicos(userId: number, createDatosFisicosDto: CreateDatosFisicosDto) {

    const user = await this.findUserById(userId)


    const existingData = await this.datosFisicosRepository.findOne({
      where: { usuarioId: userId },
    })

    if (existingData) {
      throw new BadRequestException("Los datos físicos ya existen para este usuario")
    }

    const datosFisicos = this.datosFisicosRepository.create({
      ...createDatosFisicosDto,
      usuarioId: userId,
    })

    const savedData = await this.datosFisicosRepository.save(datosFisicos)

    return {
      message: "Datos físicos creados exitosamente",
      datosFisicos: savedData,
    }
  }

  async updateDatosFisicos(userId: number, updateDatosFisicosDto: UpdateDatosFisicosDto) {


    await this.findUserById(userId)

    const datosFisicos = await this.datosFisicosRepository.findOne({
      where: { usuarioId: userId },
    })

    if (!datosFisicos) {
      throw new NotFoundException("Datos físicos no encontrados para este usuario")
    }


    Object.assign(datosFisicos, updateDatosFisicosDto)

    const updatedData = await this.datosFisicosRepository.save(datosFisicos)

    return {
      message: "Datos físicos actualizados exitosamente",
      datosFisicos: updatedData,
    }
  }

  async getDatosFisicos(userId: number) {


    await this.findUserById(userId)

    const datosFisicos = await this.datosFisicosRepository.findOne({
      where: { usuarioId: userId },
    })

    if (!datosFisicos) {
      throw new NotFoundException("Datos físicos no encontrados para este usuario")
    }

    return {
      message: "Datos físicos obtenidos exitosamente",
      datosFisicos,
    }
  }

  async getCompleteProfile(userId: number) {
    const user = await this.findUserById(userId)
    const { password: _, ...userWithoutPassword } = user

    return {
      message: "Perfil completo obtenido exitosamente",
      user: userWithoutPassword,
    }
  }

  async deleteUser(id: number) {
    const user = await this.findUserById(id)

    await this.usuarioRepository.remove(user)

    return {
      message: "Usuario eliminado exitosamente",
    }
  }
}
