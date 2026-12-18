import {
  insertTask,
  findTasksByUser,
  findTaskById,
  updateTaskInstance,
  removeTask,
} from '../repositories/task.repository.js';
import { AppError } from '../utils/AppError.js';

/** El controlador proporciona el propietario autenticado junto con los datos validados. */
export const createTask = (data) => insertTask(data);

/** Limita el listado a la cuenta autenticada. */
export const findAllTasks = async (userId, { page, limit } = {}) => {
  const currentPage = Number(page ?? 1);
  const pageSize = Number(limit ?? 10);
  const { rows, count } = await findTasksByUser(userId, {
    limit: pageSize,
    offset: (currentPage - 1) * pageSize,
  });
  const totalPages = Math.ceil(count / pageSize);

  return {
    tasks: rows,
    pagination: {
      page: currentPage,
      limit: pageSize,
      total: count,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1 && totalPages > 0,
      nextPage: currentPage < totalPages ? currentPage + 1 : null,
    },
  };
};

/**
 * Centraliza la comprobación de propiedad para leer, editar y eliminar.
 * @throws {AppError} Devuelve el mismo 404 para tareas ajenas e inexistentes.
 */
export const getTask = async (id, userId) => {
  const task = await findTaskById(id, userId);
  if (!task) throw new AppError('Tarea no encontrada', 404);
  return task;
};

/** Aplica únicamente los cambios seleccionados por el DTO de edición. */
export const updateTask = async (id, userId, data) => {
  const task = await getTask(id, userId);
  return updateTaskInstance(task, data);
};

/** Elimina la instancia que pasó la comprobación de propiedad. */
export const deleteTask = async (id, userId) => {
  const task = await getTask(id, userId);
  await removeTask(task);
};

/** Completar dos veces una tarea mantiene el mismo estado final. */
export const completeTask = async (id, userId) => {
  const task = await getTask(id, userId);
  return updateTaskInstance(task, { completed: true });
};
