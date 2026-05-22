import { ApiProperty } from '@nestjs/swagger';

export class ApiInfoDataDto {
  @ApiProperty({ description: 'API title', example: 'NestJS Backend API' })
  title!: string;

  @ApiProperty({
    description: 'API description',
    example: 'Backend API for NestJS application',
  })
  description!: string;

  @ApiProperty({ description: 'API version', example: 'v1.0.0-latest' })
  version!: string;

  @ApiProperty({ description: 'Runtime environment', example: 'production' })
  environment!: string;

  @ApiProperty({ description: 'Maintainer', example: 'Котёнок Ильназик' })
  developer!: string;

  @ApiProperty({
    description: 'Backend URL',
    example: 'https://api.example.com',
  })
  backend_url!: string;

  @ApiProperty({
    description: 'Web app URL',
    example: 'https://example.com',
  })
  webapp_url!: string;

  @ApiProperty({
    description: 'Swagger UI URL',
    example: 'https://api.example.com/docs',
  })
  docs_url!: string;
}

export class ApiInfoResponseDto {
  @ApiProperty({ example: 'ok', description: 'Response status' })
  status!: string;

  @ApiProperty({ example: 'API information', description: 'Response message' })
  message!: string;

  @ApiProperty({ type: ApiInfoDataDto })
  data!: ApiInfoDataDto;

  @ApiProperty({ example: 'uuid-v4-string', description: 'Request ID' })
  request_id?: string;
}
