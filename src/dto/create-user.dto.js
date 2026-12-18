/** Selecciona los datos de registro y descarta campos adicionales del cliente. */
export function createUserDto(body) {
  return {
    name: body.name,
    email: body.email,
    password: body.password,
  };
}
