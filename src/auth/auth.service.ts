import { Injectable, UnauthorizedException, ConflictException, BadRequestException } from "@nestjs/common"
import  { JwtService } from "@nestjs/jwt"
import  { Repository } from "typeorm"
import { InjectRepository } from "@nestjs/typeorm"
import * as bcrypt from "bcrypt"
import { v4 as uuidv4 } from "uuid"
import { Usuario } from "../entities/usuario.entity"
import { VerificationToken } from "../entities/verification-token.entity"
import  { RegisterDto } from "./dto/register.dto"
import  { LoginDto } from "./dto/login.dto"
import  { EmailService } from "../email/email.service"

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectRepository(VerificationToken)
    private readonly verificationTokenRepository: Repository<VerificationToken>,
    private readonly jwtService: JwtService,
    private readonly emailService: EmailService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { nombre, apellidos, email, password } = registerDto

    const existingUser = await this.usuarioRepository.findOne({
      where: { email },
    })

    if (existingUser) {
      throw new ConflictException("El usuario ya existe con este email")
    }

    const saltRounds = 10
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    const newUser = this.usuarioRepository.create({
      nombre,
      apellidos,
      email,
      password: hashedPassword,
      emailVerificado: false,
    })

    const savedUser = await this.usuarioRepository.save(newUser)
    await this.generateAndSendVerificationToken(savedUser)

    const { password: _, ...userWithoutPassword } = savedUser

    return {
      message: "Usuario registrado exitosamente. Por favor verifica tu email para activar tu cuenta.",
      user: userWithoutPassword,
    }
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto

    const user = await this.usuarioRepository.findOne({
      where: { email },
    })

    if (!user || !user.password) {
      throw new UnauthorizedException("Credenciales inválidas")
    }

    console.log("Password recibido (DTO):", password);
    console.log("Password en BD:", user.password);

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      throw new UnauthorizedException("Credenciales inválidas")
    }

    if (!user.emailVerificado) {
      throw new UnauthorizedException("Debes verificar tu email antes de iniciar sesión")
    }

    const payload = { sub: user.id, email: user.email }
    
    // LÍNEA CORREGIDA - agregado expiresIn
    const token = this.jwtService.sign(payload, { expiresIn: '24h' })

    const { password: _, ...userWithoutPassword } = user

    return {
      message: "Login exitoso",
      user: userWithoutPassword,
      access_token: token,
    }
  }

  async verifyEmailWithToken(token: string) {
    const verificationToken = await this.verificationTokenRepository.findOne({
      where: {
        token,
        used: false,
        type: "email_verification",
      },
      relations: ["user"],
    })

    if (!verificationToken) {
      throw new BadRequestException("Token de verificación inválido o expirado")
    }

    if (new Date() > verificationToken.expiresAt) {
      throw new BadRequestException("Token de verificación expirado")
    }

    const user = verificationToken.user
    user.emailVerificado = true
    await this.usuarioRepository.save(user)

    verificationToken.used = true
    await this.verificationTokenRepository.save(verificationToken)

    await this.emailService.sendWelcomeEmail(user.email, user.nombre)

    return {
      message: "Email verificado exitosamente. ¡Bienvenido a FitLife!",
    }
  }

  async resendVerificationEmail(email: string) {
    const user = await this.usuarioRepository.findOne({
      where: { email },
    })

    if (!user) {
      throw new BadRequestException("Usuario no encontrado")
    }

    if (user.emailVerificado) {
      throw new BadRequestException("El email ya está verificado")
    }

    await this.verificationTokenRepository.update(
      { userId: user.id, used: false, type: "email_verification" },
      { used: true },
    )

    await this.generateAndSendVerificationToken(user)

    return {
      message: "Email de verificación reenviado exitosamente",
    }
  }

  private async generateAndSendVerificationToken(user: Usuario) {
    const token = uuidv4()
    const expiresAt = new Date()
    expiresAt.setHours(expiresAt.getHours() + 24)

    const verificationToken = this.verificationTokenRepository.create({
      token,
      userId: user.id,
      expiresAt,
      type: "email_verification",
    })

    await this.verificationTokenRepository.save(verificationToken)
    await this.emailService.sendVerificationEmail(user.email, user.nombre, token)
  }

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usuarioRepository.findOne({
      where: { email },
    })

    if (user && (await bcrypt.compare(password, user.password))) {
      const { password: _, ...result } = user
      return result
    }
    return null
  }

  async findUserById(id: number): Promise<Usuario> {
    const user = await this.usuarioRepository.findOne({
      where: { id },
      relations: ["datosFisicos"],
    })

    if (!user) {
      throw new BadRequestException("Usuario no encontrado")
    }

    return user
  }

  async verifyEmail(userId: number) {
    const user = await this.findUserById(userId)
    user.emailVerificado = true
    await this.usuarioRepository.save(user)

    return {
      message: "Email verificado exitosamente",
    }
  }
}