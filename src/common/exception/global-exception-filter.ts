import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();

        // Determine status code
        const status = exception instanceof HttpException
            ? exception.getStatus()
            : HttpStatus.INTERNAL_SERVER_ERROR;

        // Extract the message from NestJS exceptions
        const exceptionResponse = exception instanceof HttpException
            ? exception.getResponse()
            : null;

        const message = typeof exceptionResponse === 'object' && exceptionResponse !== null
            ? (exceptionResponse as any).message || exception.message
            : exception.message || 'Internal server error';

        // Return the exact same structure as success interceptor
        response.status(status).json({
            success: false,
            message: Array.isArray(message) ? message[0] : message, // Handle class-validator arrays
            data: null,
            meta: null
        });
    }
}