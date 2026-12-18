/** Define los datos públicos del usuario y excluye el hash de la contraseña. */
export function toUserResponse(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}
