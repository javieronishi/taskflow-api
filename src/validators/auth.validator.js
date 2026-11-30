import { body } from 'express-validator';

export const registerValidator = [
  body('name').trim().notEmpty().withMessage('El nombre es requerido'),

  body('email')
    .trim()
    .isEmail()
    .withMessage('Correo electrónico inválido')
    .toLowerCase(),

  body('password')
    .isLength({ min: 6 })
    .withMessage('La contraseña debe tener mínimo 6 caracteres'),
];

export const loginValidator = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Correo electrónico inválido')
    .toLowerCase(),

  body('password').notEmpty().withMessage('La contraseña es requerida'),
];
