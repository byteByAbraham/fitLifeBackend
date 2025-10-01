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

@Entity("planes_nutricion")
export class PlanNutricion {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: "usuario_id" })
  usuarioId: number

  @Column({ length: 200 })
  nombre: string

  @Column("text", { nullable: true })
  descripcion: string

@Column("json")
comidas: { nombre: string; calorias: number; hora: string }[];


  @Column({ name: "calorias_objetivo", nullable: true })
  caloriasObjetivo: number

  @Column({ default: true })
  activo: boolean

  @CreateDateColumn({ name: "fecha_creacion" })
  fechaCreacion: Date

  @UpdateDateColumn({ name: "fecha_actualizacion" })
  fechaActualizacion: Date

  @ManyToOne(
    () => Usuario,
    (usuario) => usuario.planesNutricion,
  )
  @JoinColumn({ name: "usuario_id" })
  usuario: Usuario
}


