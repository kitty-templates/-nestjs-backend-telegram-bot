import { ApiResponseOptions } from '@nestjs/swagger';

import { ErrorResponseDto } from './responses';

export const ERROR_400: ApiResponseOptions = {
  status: 400,
  description: 'Bad Request',
  type: ErrorResponseDto,
};

export const ERROR_401: ApiResponseOptions = {
  status: 401,
  description: 'Unauthorized',
  type: ErrorResponseDto,
};

export const ERROR_403: ApiResponseOptions = {
  status: 403,
  description: 'Forbidden',
  type: ErrorResponseDto,
};

export const ERROR_404: ApiResponseOptions = {
  status: 404,
  description: 'Not Found',
  type: ErrorResponseDto,
};

export const ERROR_405: ApiResponseOptions = {
  status: 405,
  description: 'Method Not Allowed',
  type: ErrorResponseDto,
};

export const ERROR_409: ApiResponseOptions = {
  status: 409,
  description: 'Conflict',
  type: ErrorResponseDto,
};

export const ERROR_410: ApiResponseOptions = {
  status: 410,
  description: 'Gone',
  type: ErrorResponseDto,
};

export const ERROR_422: ApiResponseOptions = {
  status: 422,
  description: 'Validation Error',
  type: ErrorResponseDto,
};

export const ERROR_429: ApiResponseOptions = {
  status: 429,
  description: 'Too Many Requests',
  type: ErrorResponseDto,
};

export const ERROR_500: ApiResponseOptions = {
  status: 500,
  description: 'Internal Server Error',
  type: ErrorResponseDto,
};

export const ERROR_502: ApiResponseOptions = {
  status: 502,
  description: 'Bad Gateway',
  type: ErrorResponseDto,
};

export const ERROR_503: ApiResponseOptions = {
  status: 503,
  description: 'Service Unavailable',
  type: ErrorResponseDto,
};

export const ERROR_504: ApiResponseOptions = {
  status: 504,
  description: 'Gateway Timeout',
  type: ErrorResponseDto,
};
