import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WearableController } from './wearable.controller';
import { WearableService } from './wearable.service';
import { UserWearableToken } from '../entities/UserWearableToken';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserWearableToken]),
    HttpModule.register({
      timeout: 5000,
      maxRedirects: 5,
    }),
  ],
  controllers: [WearableController],
  providers: [WearableService],
  exports: [WearableService],
})
export class WearableModule {}