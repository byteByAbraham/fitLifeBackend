import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { WearableService } from './wearable.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('api/wearable')
@UseGuards(JwtAuthGuard)
export class WearableController {
  constructor(private readonly wearableService: WearableService) {}

  @Post('fitbit/connect')
  async connectFitbit(@Req() req, @Body() body: { code: string }) {
    const usuarioId = req.user.id;
    return await this.wearableService.connectFitbit(usuarioId, body.code);
  }

  @Get('data')
  async getWearableData(@Req() req) {
    const usuarioId = req.user.id;
    return await this.wearableService.syncWearableData(usuarioId);
  }

  @Post('sync')
  async syncData(@Req() req) {
    const usuarioId = req.user.id;
    return await this.wearableService.syncWearableData(usuarioId);
  }

  @Get('providers')
  async getConnectedProviders(@Req() req) {
    const usuarioId = req.user.id;
    return await this.wearableService.getConnectedProviders(usuarioId);
  }
}