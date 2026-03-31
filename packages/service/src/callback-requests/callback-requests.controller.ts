import { Body, Controller, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  CallbackRequestReceiptDto,
  CreateCallbackRequestDto,
} from './dto/create-callback-request.dto';
import { CallbackRequestsService } from './callback-requests.service';

@ApiTags('callback-requests')
@Controller('callback-requests')
export class CallbackRequestsController {
  constructor(
    private readonly callbackRequestsService: CallbackRequestsService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Store a callback request as an HTML file' })
  @ApiCreatedResponse({ type: CallbackRequestReceiptDto })
  create(
    @Body() dto: CreateCallbackRequestDto,
  ): Promise<CallbackRequestReceiptDto> {
    return this.callbackRequestsService.create(dto);
  }
}
