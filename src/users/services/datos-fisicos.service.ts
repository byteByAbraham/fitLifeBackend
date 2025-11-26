import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import { Usuario } from "../../entities/usuario.entity"
import { DatosFisicos } from "../../entities/datos-fisicos.entity"
import { CreateDatosFisicosDto } from "../dto/create-datos-fisicos.dto"
import { Experiencia } from "../../entities/datos-fisicos.entity"

@Injectable()
export class DatosFisicosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectRepository(DatosFisicos)
    private readonly datosFisicosRepository: Repository<DatosFisicos>
  ) {}

  async createDatosFisicos(userId: number, createDatosFisicosDto: CreateDatosFisicosDto) {
    const user = await this.usuarioRepository.findOne({ where: { id: userId } })
    if (!user) throw new NotFoundException("Usuario no encontrado")

    const existingData = await this.datosFisicosRepository.findOne({
      where: { usuarioId: userId },
    })
    if (existingData) {
      throw new BadRequestException("Los datos físicos ya existen para este usuario")
    }

    const datosFisicos = this.datosFisicosRepository.create({
      ...createDatosFisicosDto,
      usuarioId: userId,
      experiencia: createDatosFisicosDto.experiencia || Experiencia.PRINCIPIANTE,
    })

    const savedData = await this.datosFisicosRepository.save(datosFisicos)
    return {
      message: "Datos físicos creados exitosamente",
      datosFisicos: savedData,
    }
  }

  async calcularIMC(userId: number): Promise<number> {
    const datos = await this.datosFisicosRepository.findOne({
      where: { usuarioId: userId },
    })
    if (!datos) throw new NotFoundException("Datos físicos no encontrados")
    
    return datos.peso / Math.pow(datos.altura / 100, 2)
  }
}