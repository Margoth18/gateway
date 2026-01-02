import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class RpcCustomExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    const rpcError = exception.getError();

    const normalized = this.normalizeRpcError(rpcError);

    return response.status(normalized.status).json({
      statusCode: normalized.status,
      timestamp: new Date().toISOString(),
      message: normalized.message,
      path: ctx.getRequest().url,
      method: ctx.getRequest().method,
    });
  }

  private normalizeRpcError(rpcError: any): { status: number; message: string } {
    // Caso 1: error estructurado desde microservicios (ej: { status: 400, message: '...' })
    if (
      rpcError &&
      typeof rpcError === 'object' &&
      'status' in rpcError &&
      'message' in rpcError
    ) {
      return {
        status: this.ensureValidStatus(rpcError.status),
        message: String(rpcError.message),
      };
    }

    // Caso 2: error personalizado con código de estado
    if (
      rpcError &&
      typeof rpcError === 'object' &&
      'statusCode' in rpcError
    ) {
      return {
        status: this.ensureValidStatus(rpcError.statusCode),
        message: rpcError.message || 'Error from microservice',
      };
    }

    // Caso 3: error en formato de validación (ej: Prisma, class-validator)
    if (
      rpcError &&
      typeof rpcError === 'object' &&
      'error' in rpcError
    ) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: String(rpcError.error),
      };
    }

    // Caso 4: error es un string (mensaje directo desde microservicio)
    if (typeof rpcError === 'string') {
      // Mapeo de mensajes comunes del examen a códigos HTTP
      const status = this.mapErrorMessageToStatus(rpcError);
      return {
        status,
        message: rpcError,
      };
    }

    // Caso 5: error inesperado o estructura desconocida
    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal server error - Unexpected RPC response',
    };
  }

  private ensureValidStatus(status: any): number {
    if (typeof status === 'number' && status >= 100 && status < 600) {
      return status;
    }
    return HttpStatus.INTERNAL_SERVER_ERROR;
  }

  private mapErrorMessageToStatus(message: string): number {
    const lowerMessage = message.toLowerCase();
    
    // Errores de validación del examen
    if (
      lowerMessage.includes('no encontrado') ||
      lowerMessage.includes('no existe') ||
      lowerMessage.includes('not found')
    ) {
      return HttpStatus.NOT_FOUND;
    }

    if (
      lowerMessage.includes('duplicado') ||
      lowerMessage.includes('ya existe') ||
      lowerMessage.includes('único') ||
      lowerMessage.includes('unique') ||
      lowerMessage.includes('duplicate')
    ) {
      return HttpStatus.CONFLICT;
    }

    if (
      lowerMessage.includes('inválido') ||
      lowerMessage.includes('no válido') ||
      lowerMessage.includes('invalid') ||
      lowerMessage.includes('validation')
    ) {
      return HttpStatus.BAD_REQUEST;
    }

    if (
      lowerMessage.includes('inactivo') ||
      lowerMessage.includes('desactivado') ||
      lowerMessage.includes('inactive')
    ) {
      return HttpStatus.BAD_REQUEST;
    }

    if (
      lowerMessage.includes('fecha pasada') ||
      lowerMessage.includes('fecha futura') ||
      lowerMessage.includes('past date') ||
      lowerMessage.includes('future date')
    ) {
      return HttpStatus.BAD_REQUEST;
    }

    // Error por defecto
    return HttpStatus.BAD_REQUEST;
  }
}