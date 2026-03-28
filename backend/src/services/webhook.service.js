const ProductService = require('./product.service');
const WhatsAppMessageModel = require('../models/whatsappMessage.model');

const lookupStock = async (productName) => {
  const products = await ProductService.searchStock(productName);

  return {
    found: products.length > 0,
    total: products.length,
    products,
  };
};

const logInboundMessage = async (payload) => {
  return WhatsAppMessageModel.createMessageLog({
    lead_id: payload.lead_id || null,
    wa_message_id: payload.wa_message_id || null,
    direction: payload.direction || 'inbound',
    content: payload.content || '',
  });
};

module.exports = {
  lookupStock,
  logInboundMessage,
};
