import { Injectable } from '@nestjs/common';
import {
  CallbackRequestReceiptDto,
  CreateCallbackRequestDto,
} from './dto/create-callback-request.dto';
import { CallbackRequestStorageService } from './callback-request-storage.service';
import { buildCallbackRequestHtml } from './callback-request-html';

@Injectable()
export class CallbackRequestsService {
  constructor(
    private readonly callbackRequestStorageService: CallbackRequestStorageService,
  ) {}

  async create(
    dto: CreateCallbackRequestDto,
  ): Promise<CallbackRequestReceiptDto> {
    const storedAt = new Date();
    const fileName = this.callbackRequestStorageService.createFileName(storedAt);
    const html = buildCallbackRequestHtml(dto, { fileName, storedAt });

    await this.callbackRequestStorageService.store(fileName, html);

    return {
      message: 'Callback request stored successfully.',
      fileName,
      storedAt: storedAt.toISOString(),
    };
  }
}
