import { param } from 'express-validator';

// param() lee el identificador de la URL antes de consultar PostgreSQL.
export const uuidParamValidator = [
  param('id').isUUID().withMessage('Formato de ID inválido'),
];
