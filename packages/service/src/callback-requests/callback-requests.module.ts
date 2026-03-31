import { Module } from '@nestjs/common';
import { CallbackRequestsController } from './callback-requests.controller';
import { CallbackRequestsService } from './callback-requests.service';
import { CallbackRequestStorageService } from './callback-request-storage.service';

@Module({
  controllers: [CallbackRequestsController],
  providers: [CallbackRequestsService, CallbackRequestStorageService],
})
export class CallbackRequestsModule {}
