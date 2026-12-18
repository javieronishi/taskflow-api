import { Router } from 'express';

import {
  createTaskHandler,
  getAllTasksHandler,
  getTaskHandler,
  updateTaskHandler,
  completeTaskHandler,
  deleteTaskHandler,
} from '../controllers/task.controller.js';
import {
  createTaskValidator,
  paginationValidator,
  updateTaskValidator,
} from '../validators/task.validator.js';
import { validate } from '../middlewares/validation.middleware.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { uuidParamValidator } from '../validators/common.validator.js';

const router = Router();

/** Lista las tareas de la cuenta autenticada. */
router.get(
  '/',
  authenticate,
  paginationValidator,
  validate,
  getAllTasksHandler
);

/** Crea una tarea para el propietario identificado por el token. */
router.post(
  '/',
  authenticate,
  createTaskValidator,
  validate,
  createTaskHandler
);

/** Consulta una tarea por su UUID y su propietario. */
router.get('/:id', authenticate, uuidParamValidator, validate, getTaskHandler);

/** Permite editar el título, la descripción o ambos. */
router.put(
  '/:id',
  authenticate,
  uuidParamValidator,
  updateTaskValidator,
  validate,
  updateTaskHandler
);

/** Elimina una tarea de la cuenta autenticada. */
router.delete(
  '/:id',
  authenticate,
  uuidParamValidator,
  validate,
  deleteTaskHandler
);

/** Marca la tarea como completada sin modificar los demás campos. */
router.patch(
  '/:id/complete',
  authenticate,
  uuidParamValidator,
  validate,
  completeTaskHandler
);

export default router;
