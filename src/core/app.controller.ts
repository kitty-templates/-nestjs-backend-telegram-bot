import type { Request } from 'express';

import { Controller, Get, Req } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiResponse } from '@nestjs/swagger';

import { ERROR_500 } from '@/shared/dto';

import { AppService } from './app.service';
import { ApiInfoResponseDto, HealthResponseDto } from './dto';

@Controller()
export class AppController {
  public constructor(private readonly appService: AppService) {}

  @ApiOperation({
    summary: 'API Info',
    description: 'Basic API information',
  })
  @ApiOkResponse({
    description: 'Returns API information',
    type: ApiInfoResponseDto,
  })
  @ApiResponse(ERROR_500)
  @Get()
  public apiInfo(@Req() req: Request): ApiInfoResponseDto {
    return this.appService.apiInfo(req);
  }

  @ApiOperation({
    summary: 'Health check',
    description: 'Checks if the application is running.',
  })
  @ApiOkResponse({
    type: HealthResponseDto,
  })
  @ApiResponse(ERROR_500)
  @Get('health')
  public health(): HealthResponseDto {
    return this.appService.health();
  }
}
