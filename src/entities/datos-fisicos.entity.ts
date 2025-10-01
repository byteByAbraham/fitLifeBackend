import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from "typeorm"
import { Usuario } from "./usuario.entity"

export enum Sexo {
  MASCULINO = "M",
  FEMENINO = "F",
  OTRO = "Otro",
}

export enum NivelActividad {
  SEDENTARIO = "Sedentario",
  LIGERO = "Ligero",
  MODERADO = "Moderado",
  INTENSO = "Intenso",
}

export enum Experiencia {
  PRINCIPIANTE = "Principiante",
  INTERMEDIO = "Intermedio",
  AVANZADO = "Avanzado",
}

@Entity("datos_fisicos")
export class DatosFisicos {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: "usuario_id" })
  usuarioId: number

  @Column()
  edad: number

  @Column({
    type: "enum",
    enum: Sexo,
  })
  sexo: Sexo

  @Column("decimal", { precision: 5, scale: 2 })
  peso: number

  @Column()
  altura: number

  @Column({
    name: "nivel_actividad",
    type: "enum",
    enum: NivelActividad,
  })
  nivelActividad: NivelActividad

  @Column({ length: 100, nullable: true })
  objetivo: string

  @Column({
    type: "enum",
    enum: Experiencia,
    default: Experiencia.PRINCIPIANTE,
  })
  experiencia: Experiencia

  @Column("text", { nullable: true })
  limitaciones: string

  @CreateDateColumn({ name: "fecha_creacion" })
  fechaCreacion: Date

  @UpdateDateColumn({ name: "fecha_actualizacion" })
  fechaActualizacion: Date

  @OneToOne(
    () => Usuario,
    (usuario) => usuario.datosFisicos,
  )
  @JoinColumn({ name: "usuario_id" })
  usuario: Usuario
}
