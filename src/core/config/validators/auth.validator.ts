import { IsOptional, IsString } from 'class-validator';

export class AuthValidator {
  @IsString()
  @IsOptional()
  public COOKIES_SECRET?: string;
}
