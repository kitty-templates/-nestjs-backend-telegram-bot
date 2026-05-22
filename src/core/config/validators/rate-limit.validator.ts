import { IsInt, Min } from 'class-validator';

export class RateLimitValidator {
  @IsInt()
  @Min(0)
  public API_RATELIMIT_MAX_REQUESTS!: number;

  @IsInt()
  @Min(1)
  public API_RATELIMIT_WINDOW_SECONDS!: number;

  @IsInt()
  @Min(0)
  public API_RATELIMIT_BAN_SECONDS!: number;
}
