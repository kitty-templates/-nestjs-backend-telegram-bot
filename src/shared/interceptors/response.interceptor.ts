import { map, Observable } from 'rxjs';

import type { Request } from 'express';

import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';

import { REQUEST_ID_HEADER } from '@/shared/middlewares';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const requestId = request.headers[REQUEST_ID_HEADER];

    return next.handle().pipe(
      map((data) => {
        if (data && typeof data === 'object' && !Array.isArray(data)) {
          return {
            ...data,
            request_id: requestId,
          };
        }

        return {
          status: 'ok',
          message: 'Success',
          data,
          request_id: requestId,
        };
      }),
    );
  }
}
