/** El propietario se obtiene del JWT, por eso el DTO omite userId. */
export function createTaskDto(body) {
  return {
    title: body.title,
    ...(body.description !== undefined && { description: body.description }),
  };
}
