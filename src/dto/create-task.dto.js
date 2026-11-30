export function createTaskDto(body) {
  return {
    title: body.title,
    ...(body.description !== undefined && { description: body.description }),
  };
}

