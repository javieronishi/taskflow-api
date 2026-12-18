import {
  createTask,
  findAllTasks,
  getTask,
  updateTask,
  completeTask,
  deleteTask,
} from '../services/task.service.js';
import { successResponse } from '../utils/response.js';
import { updateTaskDto } from '../dto/update-task.dto.js';
import { toTaskResponse } from '../dto/task-response.dto.js';
import { createTaskDto } from '../dto/create-task.dto.js';

/** Convierte cada tarea del usuario a su representación pública. */
export const getAllTasksHandler = async (req, res) => {
  const { page, limit } = req.query;
  const { tasks, pagination } = await findAllTasks(req.user.id, {
    page,
    limit,
  });

  return successResponse(
    res,
    tasks.map(toTaskResponse),
    'Tareas obtenidas',
    200,
    pagination
  );
};

/** Asigna la tarea al usuario identificado por el JWT. */
export const createTaskHandler = async (req, res) => {
  const dto = createTaskDto(req.body);
  const task = await createTask({
    ...dto,
    userId: req.user.id,
  });

  return successResponse(res, toTaskResponse(task), 'Tarea creada', 201);
};

/** Combina el identificador de la ruta con la identidad autenticada. */
export const getTaskHandler = async (req, res) => {
  const task = await getTask(req.params.id, req.user.id);

  return successResponse(res, toTaskResponse(task), 'Tarea obtenida');
};

/** Selecciona los campos editables antes de llamar al servicio. */
export const updateTaskHandler = async (req, res) => {
  const task = await updateTask(
    req.params.id,
    req.user.id,
    updateTaskDto(req.body)
  );

  return successResponse(res, toTaskResponse(task), 'Tarea actualizada');
};

/** Devuelve data en null porque el recurso ya fue eliminado. */
export const deleteTaskHandler = async (req, res) => {
  await deleteTask(req.params.id, req.user.id);

  return successResponse(res, null, 'Tarea eliminada');
};

/** Marca la tarea como completada sin aceptar otros cambios. */
export const completeTaskHandler = async (req, res) => {
  const task = await completeTask(req.params.id, req.user.id);

  return successResponse(res, toTaskResponse(task), 'Tarea completada');
};
