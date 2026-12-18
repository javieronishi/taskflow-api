/** Representa un error de negocio cuyo mensaje puede recibir el cliente. */
export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
