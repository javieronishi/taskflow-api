/** Mantiene la misma estructura al crear, consultar y modificar una tarea. */
export function toTaskResponse(task) {
  return {
    id: task.id,
    title: task.title,
    description: task.description ?? null,
    completed: task.completed,
  };
}
