import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm"
import { Usuario } from "./usuario.entity"

@Entity("verification_tokens")
export class VerificationToken {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ unique: true, length: 255 })
  token: string

  @Column({ name: "user_id" })
  userId: number

  @Column({ name: "expires_at" })
  expiresAt: Date

  @Column({ default: false })
  used: boolean

  @Column({
    type: "enum",
    enum: ["email_verification", "password_reset"],
    default: "email_verification",
  })
  type: string

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date

  @ManyToOne(() => Usuario, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user: Usuario
}
