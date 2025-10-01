import { Controller, Post, Body, UseGuards, Get, Req } from "@nestjs/common"
import type { AuthSimpleService } from "./auth-simple.service"
import type { RegisterDto } from "./dto/register.dto"
import { JwtAuthGuard } from "./guards/jwt-auth.guard"
import { LocalAuthGuard } from "./guards/local-auth.guard"

@Controller("auth")
export class AuthSimpleController {
  private authService: AuthSimpleService

  constructor(authService: AuthSimpleService) {
    this.authService = authService
  }

  @Post('register')
  async register(@Body() data: RegisterDto) {
    return this.authService.register(data);
  }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Req() req: any) {
    return this.authService.login(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@Req() req: any) {
    const user = await this.authService.findUserById(req.user.sub);
    const { password: _, ...userResult } = user;
    return {
      message: 'Perfil obtenido exitosamente',
      user: userResult,
    };
  }

  @Post('verify-email')
  async verifyEmail(@Body() body: { token: string }) {
    return this.authService.verifyEmail(body.token);
  }

  @Post('resend-verification')
  async resendVerification(@Body() body: { email: string }) {
    return this.authService.resendVerification(body.email);
  }

  @Get("test")
  getTest() {
    return {
      message: "Auth module working!",
      timestamp: new Date().toISOString(),
    }
  }
}
