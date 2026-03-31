import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CallbackRequestsModule } from './callback-requests/callback-requests.module';
import { HealthController } from './health/health.controller';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), CallbackRequestsModule],
  controllers: [HealthController],
})
export class AppModule {}
