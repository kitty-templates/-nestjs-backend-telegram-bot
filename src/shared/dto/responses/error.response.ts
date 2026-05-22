import { ApiProperty } from '@nestjs/swagger';

export class ErrorBodyDto {
  @ApiProperty({ example: 'bad_request' })
  code!: string;

  @ApiProperty({ example: 'Error message' })
  message!: string;

  @ApiProperty({
    required: false,
    nullable: true,
    example: { field: 'error details' },
  })
  details?: any;
}

export class ErrorResponseDto {
  @ApiProperty({ example: 'error' })
  status!: string;

  @ApiProperty({ example: 'validation_failed' })
  code!: string;

  @ApiProperty({ example: 'Validation failed' })
  message!: string;

  @ApiProperty({
    required: false,
    nullable: true,
    example: { field: 'error details' },
  })
  details?: any;

  @ApiProperty({ example: 'uuid-v4-string' })
  request_id?: string;
}
