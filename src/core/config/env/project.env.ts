import { registerAs } from '@nestjs/config';

import { validateEnv } from '@/shared/utils';

import { ProjectConfig } from '@/core/config/interfaces';
import { ProjectValidator } from '@/core/config/validators';

export const projectEnv = registerAs<ProjectConfig>('project', () => {
  validateEnv(process.env, ProjectValidator);

  return {
    name: process.env.PROJECT_NAME!,
    description: process.env.PROJECT_DESCRIPTION!,
    developer: process.env.PROJECT_DEVELOPER!,
  };
});
