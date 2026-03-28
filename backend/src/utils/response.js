const successResponse = (res, statusCode, message, data = {}) => {
  return res.status(statusCode).json({
    ok: true,
    message,
    ...data,
  });
};

const errorResponse = (res, statusCode, message, details = null) => {
  return res.status(statusCode).json({
    ok: false,
    message,
    ...(details ? { details } : {}),
  });
};

module.exports = {
  successResponse,
  errorResponse,
};
