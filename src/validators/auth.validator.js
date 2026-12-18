import { body } from 'express-validator';

// bail() detiene la cadena antes de que trim() convierta otros tipos en texto.
const email = body('email')
  .isString()
  .withMessage('El correo debe ser un texto')
  .bail()
  .trim()
  .isLength({ max: 255 })
  .withMessage('El correo admite hasta 255 caracteres')
  .bail()
  .isEmail()
  .withMessage('Correo electrónico inválido')
  .toLowerCase();

export const registerValidator = [
  body('name')
    .isString()
    .withMessage('El nombre debe ser un texto')
    .bail()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('El nombre debe tener entre 1 y 100 caracteres'),
  email,
  // bcrypt procesa hasta 72 bytes. Un carácter UTF-8 puede ocupar varios bytes.
  body('password')
    .isString()
    .withMessage('La contraseña debe ser un texto')
    .bail()
    .isLength({ min: 6 })
    .withMessage('La contraseña debe tener al menos 6 caracteres')
    .isByteLength({ max: 72 })
    .withMessage('La contraseña admite hasta 72 bytes'),
];

export const loginValidator = [
  email,
  // Los espacios pueden formar parte de la contraseña original.
  body('password')
    .isString()
    .withMessage('La contraseña debe ser un texto')
    .bail()
    .notEmpty()
    .withMessage('La contraseña es requerida'),
];
