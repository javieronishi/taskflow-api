import bcrypt from 'bcrypt';

import {
  insertUser,
  findUserByEmail,
  findUserById,
} from '../repositories/user.repository.js';
import { generateToken } from '../config/jwt.js';
import { AppError } from '../utils/AppError.js';

/** Genera el hash antes de guardar y traduce un correo duplicado a un error 409. */
export const register = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  try {
    return await insertUser({
      ...data,
      password: hashedPassword,
    });
  } catch (error) {
    // La restricción de la base de datos también cubre registros simultáneos.
    if (error.name === 'SequelizeUniqueConstraintError') {
      throw new AppError('El correo ya está registrado', 409);
    }
    throw error;
  }
};

/** Usa el mismo mensaje de error para un correo inexistente y una contraseña incorrecta. */
export const login = async (email, password) => {
  const user = await findUserByEmail(email);

  const passwordValid = user && (await bcrypt.compare(password, user.password));
  if (!passwordValid) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const token = generateToken({
    id: user.id,
    email: user.email,
  });

  return { token, user };
};

/** Un token vigente puede pertenecer a una cuenta que ya fue eliminada. */
export const getMe = async (userId) => {
  const user = await findUserById(userId);
  if (!user) {
    throw new AppError('Usuario no encontrado', 404);
  }

  return user;
};
