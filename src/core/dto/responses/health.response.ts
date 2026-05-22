import { ApiProperty } from '@nestjs/swagger';

export class HealthResponseDto {
  @ApiProperty({
    example: 'ok',
  })
  public status!: string;

  @ApiProperty({
    example: '2026-05-21T10:30:00.000Z',
  })
  public timestamp!: string;
}
