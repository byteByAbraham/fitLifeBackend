import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Usuario } from "./usuario.entity";

export enum TipoNotificacion {
  EJERCICIO = "ejercicio",
  NUTRICION = "nutricion",
  META = "meta",
  GENERAL = "general",
}

@Entity("notificaciones")
export class Notificacion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "usuario_id" })
  usuarioId: number;

  @Column({
    type: "enum",
    enum: TipoNotificacion,
  })
  tipo: TipoNotificacion;

  @Column({ length: 200 })
  titulo: string;

  @Column("text")
  mensaje: string;

  @Column({ default: false })
  leida: boolean;

  @Column({ type: "timestamp", nullable: true })
  fechaProgramada: Date;

  @CreateDateColumn({ name: "fecha_creacion" })
  fechaCreacion: Date;

  @ManyToOne(() => Usuario, (usuario) => usuario.notificaciones, { onDelete: "CASCADE" })
  @JoinColumn({ name: "usuario_id" })
  usuario: Usuario;
}
