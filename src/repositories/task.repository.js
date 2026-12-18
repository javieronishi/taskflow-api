import Task from '../entities/task.entity.js';

/** Sequelize asigna el UUID y el estado inicial definidos en el modelo. */
export const insertTask = (data) => Task.create(data);

/** Filtra en PostgreSQL y presenta primero las tareas más recientes. */
export const findTasksByUser = (userId, { limit, offset }) =>
  Task.findAndCountAll({
    where: { userId },
    order: [
      ['createdAt', 'DESC'],
      ['id', 'DESC'],
    ],
    limit,
    offset,
  });

/** Combina ambos identificadores para impedir el acceso a tareas ajenas. */
export const findTaskById = (id, userId) =>
  Task.findOne({ where: { id, userId } });

/** Actualiza solo los campos recibidos en la instancia seleccionada. */
export const updateTaskInstance = (task, data) => task.update(data);

/** Elimina la fila correspondiente a la instancia seleccionada. */
export const removeTask = (task) => task.destroy();
