import { body, query } from 'express-validator';

/** Crea una cadena independiente porque optional() modifica el validador. */
function validateTitle() {
  return body('title')
    .isString()
    .withMessage('El título debe ser un texto')
    .bail()
    .trim()
    .isLength({ min: 1, max: 255 })
    .withMessage('El título debe tener entre 1 y 255 caracteres');
}

const description = body('description')
  .optional()
  .isString()
  .withMessage('La descripción debe ser un texto')
  .bail()
  .trim()
  .isLength({ max: 2000 })
  .withMessage('La descripción admite hasta 2000 caracteres');

export const createTaskValidator = [validateTitle(), description];

export const updateTaskValidator = [
  // Una petición sin campos editables no debe anunciar una actualización.
  body()
    .custom(
      (data) => data?.title !== undefined || data?.description !== undefined
    )
    .withMessage('Debes enviar el título o la descripción'),
  validateTitle().optional(),
  description,
];

export const paginationValidator = [
  query('page')
    .optional()
    .isString()
    .withMessage('Envía un solo valor por parámetro')
    .bail()
    .isInt({ min: 1, max: 2147483647 })
    .withMessage('La página debe ser un entero entre 1 y 2147483647'),
  query('limit')
    .optional()
    .isString()
    .withMessage('Envía un solo valor por parámetro')
    .bail()
    .isInt({ min: 1, max: 100 })
    .withMessage('El límite debe ser un entero entre 1 y 100'),
];
