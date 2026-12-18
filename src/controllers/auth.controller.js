import { register, login, getMe } from '../services/auth.service.js';
import { successResponse } from '../utils/response.js';
import { toUserResponse } from '../dto/user-response.dto.js';
import { createUserDto } from '../dto/create-user.dto.js';

/** Responde con 201 y los datos públicos de la cuenta creada. */
export const registerHandler = async (req, res) => {
  const dto = createUserDto(req.body);
  const user = await register(dto);

  return successResponse(res, toUserResponse(user), 'Usuario registrado', 201);
};

/** Entrega el token junto al perfil público del usuario. */
export const loginHandler = async (req, res) => {
  const { token, user } = await login(req.body.email, req.body.password);

  return successResponse(
    res,
    { token, user: toUserResponse(user) },
    'Inicio de sesión exitoso'
  );
};

/** Consulta el perfil actual usando la identidad del token. */
export const getMeHandler = async (req, res) => {
  const user = await getMe(req.user.id);

  return successResponse(res, toUserResponse(user), 'Usuario autenticado');
};
