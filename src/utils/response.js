/** Envía los datos públicos del recurso y el código HTTP de la operación. */
export const successResponse = (
  res,
  data,
  message = 'Éxito',
  statusCode = 200,
  pagination
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    pagination,
  });
};

/** Solo las respuestas de validación incluyen el detalle por campo. */
export function errorResponse(res, statusCode, message, errors) {
  return res.status(statusCode).json({ success: false, message, errors });
}
