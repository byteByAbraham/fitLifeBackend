import { Controller, Post, Body, UseGuards, Get, Req } from "@nestjs/common"
import  { AuthService } from "./auth.service"
import  { RegisterDto } from "./dto/register.dto"
import { JwtAuthGuard } from "./guards/jwt-auth.guard"
import { LocalAuthGuard } from "./guards/local-auth.guard"
import  { VerifyEmailDto } from "./dto/verify-email.dto"
import  { ResendVerificationDto } from "./dto/resend-verification.dto"
import { LoginDto } from "./dto/login.dto"

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @UseGuards(LocalAuthGuard)
@Post('login')
async login(@Body() loginDto: LoginDto) {
  console.log('Body recibido:', loginDto); 
  return this.authService.login(loginDto);
}

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@Req() req: any) {
    const user = await this.authService.findUserById(req.user.sub);
    const { password: _, ...userWithoutPassword } = user;
    return {
      message: 'Perfil obtenido exitosamente',
      user: userWithoutPassword,
    };
  }

  @Post('verify-email')
  async verifyEmailWithToken(@Body() body: VerifyEmailDto) {
    return this.authService.verifyEmailWithToken(body.token);
  }

  @Post('resend-verification')
  async resendVerificationEmail(@Body() body: ResendVerificationDto) {
    return this.authService.resendVerificationEmail(body.email);
  }

  @UseGuards(JwtAuthGuard)
  @Post('verify-email-legacy')
  async verifyEmailLegacy(@Req() req: any) {
    return this.authService.verifyEmail(req.user.sub);
  }

  @Get("test")
  getTest() {
    return {
      message: "Auth module is working!",
      timestamp: new Date().toISOString(),
    }
  }
}
