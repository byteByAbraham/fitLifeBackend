import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
} from "typeorm"
import { DatosFisicos } from "./datos-fisicos.entity"
import { UserWearableToken } from "./UserWearableToken"

@Entity("usuarios")
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ length: 100 })
  nombre: string

  @Column({ length: 100 })
  apellidos: string

  @Column({ unique: true, length: 255 })
  email: string

  @Column({ length: 255 })
  password: string

  @Column({ name: "email_verificado", default: false })
  emailVerificado: boolean

  @CreateDateColumn({ name: "fecha_creacion" })
  fechaCreacion: Date

  @UpdateDateColumn({ name: "fecha_actualizacion" })
  fechaActualizacion: Date

  @OneToOne(
    () => DatosFisicos,
    (datosFisicos) => datosFisicos.usuario,
  )
  datosFisicos: DatosFisicos

  @OneToMany(() => UserWearableToken, wearableToken => wearableToken.usuario)
  wearableTokens: UserWearableToken[]

  planesEjercicio: any
  planesNutricion: any
  notificaciones: any
}