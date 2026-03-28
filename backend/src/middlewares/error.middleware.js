const { errorResponse } = require('../utils/response');

const errorMiddleware = (error, req, res, next) => {
  console.error('[ERROR]', error);

  if (error.isJoi) {
    return errorResponse(res, 400, 'Datos inválidos', error.details.map((item) => item.message));
  }

  return errorResponse(res, error.statusCode || 500, error.message || 'Error interno del servidor');
};

module.exports = errorMiddleware;
