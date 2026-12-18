import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

/** Verifica la firma y la vigencia del JWT antes de confiar en la identidad. */
export const authenticate = (req, res, next) => {
  // El encabezado debe tener dos partes, por ejemplo «Bearer eyJ...».
  const authorization = req.get('authorization') || '';
  const [scheme, token, extra] = authorization.trim().split(/\s+/);
  if (scheme.toLowerCase() !== 'bearer' || !token || extra) {
    throw new AppError('Se requiere token de autorización', 401);
  }

  try {
    req.user = jwt.verify(token, env.jwt.secret);
  } catch {
    throw new AppError('Token inválido', 401);
  }

  next();
};
