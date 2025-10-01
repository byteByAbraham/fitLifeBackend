import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm"
import { Usuario } from "./usuario.entity"
import { Experiencia } from "./datos-fisicos.entity"

@Entity("planes_ejercicio")
export class PlanEjercicio {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: "usuario_id" })
  usuarioId: number

  @Column({ length: 200 })
  nombre: string

  @Column("text", { nullable: true })
  descripcion: string

@Column("json")
ejercicios: { nombre: string; repeticiones: number; series: number }[];


  @Column({ name: "duracion_minutos", nullable: true })
  duracionMinutos: number

  @Column({
    name: "nivel_dificultad",
    type: "enum",
    enum: Experiencia,
    default: Experiencia.PRINCIPIANTE,
  })
  nivelDificultad: Experiencia

  @Column({ default: true })
  activo: boolean

  @CreateDateColumn({ name: "fecha_creacion" })
  fechaCreacion: Date

  @UpdateDateColumn({ name: "fecha_actualizacion" })
  fechaActualizacion: Date

  @ManyToOne(
    () => Usuario,
    (usuario) => usuario.planesEjercicio,
  )
  @JoinColumn({ name: "usuario_id" })
  usuario: Usuario
}
