import logger from '../config/logger.js';
import { AppError } from '../utils/AppError.js';
import { errorResponse } from '../utils/response.js';

/** Express identifica el manejador de errores por sus cuatro parámetros. */
export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);

  // Solo AppError contiene mensajes de negocio preparados para el cliente.
  if (error instanceof AppError) {
    return errorResponse(res, error.statusCode, error.message);
  }

  if (error.type === 'entity.parse.failed') {
    return errorResponse(res, 400, 'El cuerpo debe ser JSON válido');
  }
  if (error.type === 'entity.too.large') {
    return errorResponse(
      res,
      413,
      'El cuerpo de la petición es demasiado grande'
    );
  }
  if (error.status === 415) {
    return errorResponse(res, 415, 'Codificación no admitida');
  }

  // Nunca registrar el cuerpo de la petición ni los parámetros de una consulta.
  logger.error(
    { name: error.name, method: req.method, route: req.route?.path },
    'Error inesperado'
  );
  return errorResponse(res, 500, 'Error interno del servidor');
};
