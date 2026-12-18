import { Router } from 'express';

import {
  loginHandler,
  registerHandler,
  getMeHandler,
} from '../controllers/auth.controller.js';
import { validate } from '../middlewares/validation.middleware.js';
import {
  loginValidator,
  registerValidator,
} from '../validators/auth.validator.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

/** Registra una cuenta con los datos validados. */
router.post('/register', registerValidator, validate, registerHandler);

/** Comprueba las credenciales y entrega un JWT. */
router.post('/login', loginValidator, validate, loginHandler);

/** Obtiene el perfil de la cuenta identificada por el token. */
router.get('/me', authenticate, getMeHandler);

export default router;
