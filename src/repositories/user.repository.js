import User from '../entities/user.entity.js';

/** Persiste el usuario con la contraseña ya procesada por bcrypt. */
export const insertUser = (data) => User.create(data);

/** El inicio de sesión necesita el hash para comparar la contraseña. */
export const findUserByEmail = (email) =>
  User.findOne({
    where: { email },
    attributes: ['id', 'name', 'email', 'password'],
  });

/** La consulta del perfil obtiene solo los campos públicos. */
export const findUserById = (id) =>
  User.findByPk(id, {
    attributes: ['id', 'name', 'email'],
  });
