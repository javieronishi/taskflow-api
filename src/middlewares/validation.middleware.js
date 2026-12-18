import { validationResult } from 'express-validator';
import { errorResponse } from '../utils/response.js';

/** Devuelve un mensaje por campo sin exponer valores como la contraseña. */
export const validate = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = result
    .array({ onlyFirstError: true })
    .map(({ path, msg }) => ({
      field: path || 'body',
      message: msg,
    }));
  return errorResponse(res, 400, 'Error de validación', errors);
};
