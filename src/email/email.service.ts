import { Injectable, Logger } from "@nestjs/common"
import  { ConfigService } from "@nestjs/config"
// import * as nodemailer from "nodemailer" // COMENTADO TEMPORALMENTE

@Injectable()
export class EmailService {
  // private transporter: nodemailer.Transporter // COMENTADO TEMPORALMENTE
  private readonly logger = new Logger(EmailService.name)

  constructor(private configService: ConfigService) {
    // COMENTADO TEMPORALMENTE - Servicio de email desactivado
    /*
    this.transporter = nodemailer.createTransport({
      host: this.configService.get("SMTP_HOST"),
      port: this.configService.get("SMTP_PORT"),
      secure: false, 
      auth: {
        user: this.configService.get("SMTP_USER"),
        pass: this.configService.get("SMTP_PASS"),
      },
    })
    */
  }

  async sendVerificationEmail(email: string, name: string, token: string) {
    // TEMPORALMENTE DESACTIVADO - Solo log para pruebas
    this.logger.log(`[SIMULADO] Email de verificación enviado a: ${email}`);
    this.logger.log(`[SIMULADO] Token de verificación: ${token}`);
    this.logger.log(`[SIMULADO] Usuario: ${name}`);
    
    return { 
      message: 'Email simulado - servicio desactivado temporalmente',
      email: email,
      token: token
    };

    /* CÓDIGO ORIGINAL COMENTADO
    const frontendUrl = this.configService.get("FRONTEND_URL")
    const verificationUrl = `${frontendUrl}/verify-email?token=${token}`

    const mailOptions = {
      from: {
        name: this.configService.get("FROM_NAME"),
        address: this.configService.get("FROM_EMAIL"),
      },
      to: email,
      subject: "Verifica tu cuenta en FitLife",
      html: this.getVerificationEmailTemplate(name, verificationUrl),
    }

    try {
      const result = await this.transporter.sendMail(mailOptions)
      this.logger.log(`Verification email sent to ${email}`)
      return result
    } catch (error) {
      this.logger.error(`Failed to send verification email to ${email}`, error)
      throw error
    }
    */
  }

  async sendWelcomeEmail(email: string, name: string) {
    // TEMPORALMENTE DESACTIVADO - Solo log para pruebas
    this.logger.log(`[SIMULADO] Email de bienvenida enviado a: ${email}`);
    this.logger.log(`[SIMULADO] Usuario: ${name}`);
    
    return { 
      message: 'Email de bienvenida simulado - servicio desactivado temporalmente'
    };

    /* CÓDIGO ORIGINAL COMENTADO
    const mailOptions = {
      from: {
        name: this.configService.get("FROM_NAME"),
        address: this.configService.get("FROM_EMAIL"),
      },
      to: email,
      subject: "¡Bienvenido a FitLife!",
      html: this.getWelcomeEmailTemplate(name),
    }

    try {
      const result = await this.transporter.sendMail(mailOptions)
      this.logger.log(`Welcome email sent to ${email}`)
      return result
    } catch (error) {
      this.logger.error(`Failed to send welcome email to ${email}`, error)
      throw error
    }
    */
  }

  // MÉTODOS MANTENIDOS POR SI SE NECESITAN EN EL FUTURO
  private getVerificationEmailTemplate(name: string, verificationUrl: string): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Verifica tu cuenta</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #4CAF50;">¡Hola ${name}!</h1>
          <p>Gracias por registrarte en FitLife. Para completar tu registro, necesitas verificar tu dirección de email.</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verificationUrl}" 
              style="background-color: #4CAF50; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
              Verificar Email
            </a>
          </div>
          <p>Si no puedes hacer clic en el botón, copia y pega este enlace en tu navegador:</p>
          <p style="word-break: break-all; color: #666;">${verificationUrl}</p>
          <p><strong>Este enlace expira en 24 horas.</strong></p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
          <p style="font-size: 12px; color: #666;">
            Si no te registraste en FitLife, puedes ignorar este email.
          </p>
        </div>
      </body>
      </html>
    `
  }

  private getWelcomeEmailTemplate(name: string): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>¡Bienvenido a FitLife!</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #4CAF50;">¡Bienvenido a FitLife, ${name}!</h1>
          <p>Tu cuenta ha sido verificada exitosamente. Ya puedes comenzar a usar todas las funcionalidades de FitLife:</p>
          <ul>
            <li>Crear y gestionar tus planes de ejercicio</li>
            <li>Diseñar planes de nutrición personalizados</li>
            <li>Registrar tus datos físicos y progreso</li>
            <li>Recibir notificaciones y recordatorios</li>
          </ul>
          <p>¡Esperamos que disfrutes tu experiencia con FitLife!</p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
          <p style="font-size: 12px; color: #666;">
            Equipo de FitLife
          </p>
        </div>
      </body>
      </html>
    `
  }
}