import { HttpException, HttpStatus } from '@nestjs/common';

export class AppException extends HttpException {
  constructor(
    public readonly code: string,
    public readonly message: string,
    status: number = HttpStatus.INTERNAL_SERVER_ERROR,
    public readonly details?: any,
  ) {
    super({ code, message, details }, status);
  }
}

export class BadRequestException extends AppException {
  constructor(message = 'Bad Request', details?: any) {
    super('bad_request', message, HttpStatus.BAD_REQUEST, details);
  }
}

export class ValidationFailedException extends AppException {
  constructor(message = 'Validation Failed', details?: any) {
    super('validation_failed', message, HttpStatus.BAD_REQUEST, details);
  }
}

export class AuthRequiredException extends AppException {
  constructor(message = 'Authentication Required', details?: any) {
    super('auth_required', message, HttpStatus.UNAUTHORIZED, details);
  }
}

export class InvalidTokenException extends AppException {
  constructor(message = 'Invalid Token', details?: any) {
    super('invalid_token', message, HttpStatus.UNAUTHORIZED, details);
  }
}

export class ForbiddenException extends AppException {
  constructor(message = 'Forbidden', details?: any) {
    super('forbidden', message, HttpStatus.FORBIDDEN, details);
  }
}

export class PermissionDeniedException extends ForbiddenException {
  constructor(message = 'Permission Denied', details?: any) {
    super(message, details);
    (this as any).code = 'permission_denied';
  }
}

export class NotFoundException extends AppException {
  constructor(message = 'Not Found', details?: any) {
    super('not_found', message, HttpStatus.NOT_FOUND, details);
  }
}

export class ConflictException extends AppException {
  constructor(message = 'Conflict', details?: any) {
    super('conflict', message, HttpStatus.CONFLICT, details);
  }
}

export class UserBannedException extends AppException {
  constructor(message = 'User is banned', details?: any) {
    super('user_banned', message, HttpStatus.LOCKED, details);
  }
}

export class UnprocessableEntityException extends AppException {
  constructor(message = 'Unprocessable Entity', details?: any) {
    super('unprocessable_entity', message, HttpStatus.UNPROCESSABLE_ENTITY, details);
  }
}

export class RateLimitedException extends AppException {
  constructor(message = 'Too Many Requests', details?: any) {
    super('rate_limited', message, HttpStatus.TOO_MANY_REQUESTS, details);
  }
}

export class InternalErrorException extends AppException {
  constructor(message = 'Internal Server Error', details?: any) {
    super('internal_error', message, HttpStatus.INTERNAL_SERVER_ERROR, details);
  }
}
