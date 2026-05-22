import { IsEnum, IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';

import { Environment } from '@/core/config/interfaces';

export class ServerValidator {
  @IsEnum(Environment)
  public NODE_ENV!: Environment;

  @IsInt()
  @Min(1)
  @Max(65535)
  public HTTP_PORT!: number;

  @IsString()
  @IsNotEmpty()
  public HTTP_HOST!: string;

  @IsString()
  @IsNotEmpty()
  public HTTP_CORS!: string;
}
