import { Injectable, UnauthorizedException, ConflictException, BadRequestException } from "@nestjs/common"
import type { JwtService } from "@nestjs/jwt"
import type { Repository } from "typeorm"
import * as bcrypt from "bcrypt"
import { v4 as uuidv4 } from "uuid"
import type { Usuario } from "../entities/usuario.entity"
import type { VerificationToken } from "../entities/verification-token.entity"
import type { RegisterDto } from "./dto/register.dto"
import type { LoginDto } from "./dto/login.dto"
import type { EmailService } from "../email/email.service"

@Injectable()
export class AuthSimpleService {
  private usuarioRepo: Repository<Usuario>
  private tokenRepo: Repository<VerificationToken>
  private jwt: JwtService
  private email: EmailService

  constructor(
    usuarioRepository: Repository<Usuario>,
    tokenRepository: Repository<VerificationToken>,
    jwtService: JwtService,
    emailService: EmailService,
  ) {
    this.usuarioRepo = usuarioRepository
    this.tokenRepo = tokenRepository
    this.jwt = jwtService
    this.email = emailService
  }

  async register(data: RegisterDto) {
    const { nombre, apellidos, email, password } = data

    const existing = await this.usuarioRepo.findOne({ where: { email } })
    if (existing) {
      throw new ConflictException("El usuario ya existe con este email")
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = this.usuarioRepo.create({
      nombre,
      apellidos,
      email,
      password: hashedPassword,
      emailVerificado: false,
    })

    const savedUser = await this.usuarioRepo.save(newUser)
    await this.createVerificationToken(savedUser)

    const { password: _, ...userResult } = savedUser
    return {
      message: "Usuario registrado. Verifica tu email para activar tu cuenta.",
      user: userResult,
    }
  }

  async login(data: LoginDto) {
    const { email, password } = data
    const user = await this.usuarioRepo.findOne({ where: { email } })

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException("Credenciales inválidas")
    }

    if (!user.emailVerificado) {
      throw new UnauthorizedException("Debes verificar tu email antes de iniciar sesión")
    }

    const payload = { sub: user.id, email: user.email }
    const token = this.jwt.sign(payload)
    const { password: _, ...userResult } = user

    return {
      message: "Login exitoso",
      user: userResult,
      access_token: token,
    }
  }

  async verifyEmail(token: string) {
    const verificationToken = await this.tokenRepo.findOne({
      where: { token, used: false, type: "email_verification" },
      relations: ["user"],
    })

    if (!verificationToken || new Date() > verificationToken.expiresAt) {
      throw new BadRequestException("Token inválido o expirado")
    }

    const user = verificationToken.user
    user.emailVerificado = true
    await this.usuarioRepo.save(user)

    verificationToken.used = true
    await this.tokenRepo.save(verificationToken)

    await this.email.sendWelcomeEmail(user.email, user.nombre)
    return { message: "Email verificado exitosamente" }
  }

  async resendVerification(email: string) {
    const user = await this.usuarioRepo.findOne({ where: { email } })
    if (!user) {
      throw new BadRequestException("Usuario no encontrado")
    }
    if (user.emailVerificado) {
      throw new BadRequestException("El email ya está verificado")
    }

    await this.tokenRepo.update({ userId: user.id, used: false, type: "email_verification" }, { used: true })

    await this.createVerificationToken(user)
    return { message: "Email de verificación reenviado" }
  }

  private async createVerificationToken(user: Usuario) {
    const token = uuidv4()
    const expiresAt = new Date()
    expiresAt.setHours(expiresAt.getHours() + 24)

    const verificationToken = this.tokenRepo.create({
      token,
      userId: user.id,
      expiresAt,
      type: "email_verification",
    })

    await this.tokenRepo.save(verificationToken)
    await this.email.sendVerificationEmail(user.email, user.nombre, token)
  }

  async findUserById(id: number) {
    const user = await this.usuarioRepo.findOne({
      where: { id },
      relations: ["datosFisicos"],
    })
    if (!user) {
      throw new BadRequestException("Usuario no encontrado")
    }
    return user
  }

  async validateUser(email: string, password: string) {
    const user = await this.usuarioRepo.findOne({ where: { email } })
    if (user && (await bcrypt.compare(password, user.password))) {
      const { password: _, ...result } = user
      return result
    }
    return null
  }
}
