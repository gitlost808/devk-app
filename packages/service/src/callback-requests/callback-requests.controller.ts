import { Body, Controller, Post, Req } from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiHeader,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import type { FastifyRequest } from 'fastify';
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
  @ApiHeader({
    name: 'Accept-Language',
    required: false,
    description: 'Preferred locale for generated storage output, e.g. de or en.',
  })
  @ApiCreatedResponse({ type: CallbackRequestReceiptDto })
  create(
    @Body() dto: CreateCallbackRequestDto,
    @Req() request: FastifyRequest,
  ): Promise<CallbackRequestReceiptDto> {
    const acceptLanguage = request.headers['accept-language'];

    return this.callbackRequestsService.create(
      dto,
      typeof acceptLanguage === 'string' ? acceptLanguage : undefined,
    );
  }
}
