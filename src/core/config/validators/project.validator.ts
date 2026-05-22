import { IsNotEmpty, IsString } from 'class-validator';

export class ProjectValidator {
  @IsString()
  @IsNotEmpty()
  public PROJECT_NAME!: string;

  @IsString()
  @IsNotEmpty()
  public PROJECT_DESCRIPTION!: string;

  @IsString()
  @IsNotEmpty()
  public PROJECT_DEVELOPER!: string;
}
