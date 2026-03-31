import { Injectable } from "@nestjs/common";
import {
  CallbackRequestReceiptDto,
  CreateCallbackRequestDto,
} from "./dto/create-callback-request.dto";
import { CallbackRequestStorageService } from "./callback-request-storage.service";
import { buildCallbackRequestHtml } from "./callback-request-html";
import { resolveCallbackRequestLocale } from "./callback-request-locale";

@Injectable()
export class CallbackRequestsService {
  constructor(
    private readonly callbackRequestStorageService: CallbackRequestStorageService,
  ) {}

  async create(
    dto: CreateCallbackRequestDto,
    acceptLanguageHeader?: string,
  ): Promise<CallbackRequestReceiptDto> {
    const storedAt = new Date();
    const fileName =
      this.callbackRequestStorageService.createFileName(storedAt);
    const locale = resolveCallbackRequestLocale(acceptLanguageHeader);
    const html = buildCallbackRequestHtml(dto, { fileName, storedAt, locale });

    await this.callbackRequestStorageService.store(fileName, html);

    return {
      message:
        locale === "de"
          ? "Rückrufanfrage erfolgreich gespeichert."
          : "Callback request stored successfully.",
      fileName,
      storedAt: storedAt.toISOString(),
    };
  }
}
