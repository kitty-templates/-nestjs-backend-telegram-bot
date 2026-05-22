import type { Request, Response } from 'express';

import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

import { AppException } from '@/shared/exceptions';
import { REQUEST_ID_HEADER } from '@/shared/middlewares';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const requestId = request.headers[REQUEST_ID_HEADER] as string;

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let code = 'internal_error';
    let message = 'Internal Server Error';
    let details: any = null;

    if (exception instanceof AppException) {
      status = exception.getStatus();
      code = exception.code;
      message = exception.message;
      details = exception.details;
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse() as any;

      if (status === HttpStatus.BAD_REQUEST && res.message && Array.isArray(res.message)) {
        code = 'validation_failed';
        message = 'Validation Failed';
        details = res.message;
      } else {
        code = res.error || 'error';
        message = res.message || exception.message;
        details = res.details || null;
      }
    } else {
      this.logger.error(
        `Unhandled error. request_id=${requestId}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
    }

    response.status(status).json({
      status: 'error',
      code,
      message,
      details,
      request_id: requestId,
    });
  }
}
