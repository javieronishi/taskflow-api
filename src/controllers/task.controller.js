import * as taskService from '../services/task.service.js';
import { successResponse } from '../utils/response.js';
import { createTaskDto } from '../dto/create-task.dto.js';

export const getAllTasks = async (req, res) => {
  const tasks = await taskService.findAllTasks(req.user.id);

  return successResponse(res, tasks, 'Tareas obtenidas');
};

export const createTask = async (req, res) => {
  const dto = createTaskDto(req.body);
  const task = await taskService.createTask({
    ...dto,
    userId: req.user.id,
  });

  return successResponse(res, task, 'Tarea creada', 201);
};

export const getTask = async (req, res) => {
  const task = await taskService.getTask(req.params.id, req.user.id);

  return successResponse(res, task, 'Tarea obtenida');
};

export const updateTask = async (req, res) => {
  const { title, description } = req.body;
  const updateData = {};

  if (title !== undefined) updateData.title = title;
  if (description !== undefined) updateData.description = description;

  const task = await taskService.updateTask(
    req.params.id,
    req.user.id,
    updateData
  );

  return successResponse(res, task, 'Tarea actualizada');
};

export const deleteTask = async (req, res) => {
  await taskService.deleteTask(req.params.id, req.user.id);

  return successResponse(res, null, 'Tarea eliminada');
};

export const completeTask = async (req, res) => {
  const task = await taskService.completeTask(req.params.id, req.user.id);

  return successResponse(res, task, 'Tarea completada');
};
