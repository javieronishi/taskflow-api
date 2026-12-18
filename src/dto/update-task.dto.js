/** Omite los campos ausentes y permite vaciar la descripción con una cadena vacía. */
export function updateTaskDto(body) {
  const changes = {};
  if (body.title !== undefined) changes.title = body.title;
  if (body.description !== undefined) changes.description = body.description;
  return changes;
}
