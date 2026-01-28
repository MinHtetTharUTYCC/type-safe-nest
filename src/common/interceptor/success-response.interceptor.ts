import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { map } from "rxjs/internal/operators/map";
import { RESPONSE_MESSAGE } from "../decorator/response-message.decorator";

@Injectable()
export class SuccessResponseInterceptor implements NestInterceptor {
    constructor(private reflector: Reflector) { }

    intercept(context: ExecutionContext, next: CallHandler) {
        const responseMessage = this.reflector.get<string>(RESPONSE_MESSAGE, context.getHandler()) || 'Request successful';

        return next.handle().pipe(map((result) => {
            const isPaginated = result?.data && result?.meta;

            return {
                success: true,
                message: responseMessage,
                data: isPaginated ? result.data : (result ?? null),
                meta: isPaginated ? result.meta : null,
            }
        }));

    }
}