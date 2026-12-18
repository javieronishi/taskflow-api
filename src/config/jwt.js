import jwt from 'jsonwebtoken';
import { env } from './env.js';

/** Firma la identidad y añade una expiración. El contenido del JWT es legible. */
export const generateToken = (payload) => {
  return jwt.sign(payload, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn,
  });
};
