const WebhookService = require('../services/webhook.service');
const { successResponse } = require('../utils/response');

const stockLookup = async (req, res, next) => {
  try {
    const result = await WebhookService.lookupStock(req.body.productName);
    return successResponse(res, 200, 'Consulta de stock procesada correctamente', result);
  } catch (error) {
    return next(error);
  }
};

const logWhatsappMessage = async (req, res, next) => {
  try {
    const logId = await WebhookService.logInboundMessage(req.body);
    return successResponse(res, 201, 'Mensaje registrado correctamente', { logId });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  stockLookup,
  logWhatsappMessage,
};
