import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserWearableToken } from '../entities/UserWearableToken';

@Injectable()
export class WearableService {
  constructor(
    @InjectRepository(UserWearableToken)
    private readonly wearableTokenRepo: Repository<UserWearableToken>,
  ) {}

  async connectFitbit(usuarioId: number, authCode: string): Promise<UserWearableToken> {
    try {
      const tokenData = {
        access_token: 'fitbit_simulated_token_' + Date.now(),
        refresh_token: 'fitbit_simulated_refresh_' + Date.now(),
        expires_in: 28800,
      };

      const wearableToken = this.wearableTokenRepo.create({
        usuarioId,
        provider: 'fitbit',
        accessToken: tokenData.access_token,
        refreshToken: tokenData.refresh_token,
        expiresAt: new Date(Date.now() + tokenData.expires_in * 1000),
        providerData: tokenData,
      });

      return await this.wearableTokenRepo.save(wearableToken);
    } catch (error) {
      throw new Error(`Error conectando con Fitbit: ${error.message}`);
    }
  }

  async syncWearableData(usuarioId: number): Promise<any> {
    const simulatedData = {
      steps: Math.floor(Math.random() * 5000) + 5000,
      activityMinutes: Math.floor(Math.random() * 60) + 30,
      heartRate: Math.floor(Math.random() * 40) + 60,
      sleepHours: Math.round((Math.random() * 3 + 6) * 10) / 10,
      sleepQuality: Math.floor(Math.random() * 30) + 70,
      caloriesBurned: Math.floor(Math.random() * 500) + 1500,
      distance: Math.round((Math.random() * 5 + 3) * 10) / 10,
      lastSync: new Date(),
      deviceConnected: true,
    };

    return simulatedData;
  }

  async getConnectedProviders(usuarioId: number): Promise<string[]> {
    const tokens = await this.wearableTokenRepo.find({
      where: { usuarioId, isActive: true },
    });
    
    return tokens.map(token => token.provider);
  }

  async getStepsData(usuarioId: number, date: string = 'today'): Promise<any> {
    const token = await this.wearableTokenRepo.findOne({
      where: { usuarioId, provider: 'fitbit', isActive: true },
    });

    if (!token) {
      throw new Error('No hay token de wearable activo');
    }

    return {
      'activities-steps': [{
        value: Math.floor(Math.random() * 5000) + 5000,
        dateTime: date
      }]
    };
  }
}
/*para hacerlo funcionar al 100% necesitamos hacer esto, Registrar app en dev.fitbit.com → Obtener CLIENT_ID y CLIENT_SECRET

Agregar variables al .env:

FITBIT_CLIENT_ID=xxx

FITBIT_CLIENT_SECRET=xxx

FITBIT_REDIRECT_URI=http://localhost:3000/api/wearable/fitbit/callback

Implementar OAuth2 en wearable.service.ts:

Endpoint /fitbit/auth-url (devuelve URL de autorización)

Endpoint /fitbit/callback (intercambia code por token)

Endpoint /fitbit/real-data (obtiene datos reales de la API)

Actualizar syncWearableData para usar API real en lugar de datos simulados 

esto es solo para el backend para el front comentare la otra parte, att: Lester
*/