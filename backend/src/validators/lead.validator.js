const Joi = require('joi');

const phoneRegex = /^[0-9]{8,15}$/;

const createLeadSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  phone: Joi.string().pattern(phoneRegex).required().messages({
    'string.pattern.base': 'El número debe tener entre 8 y 15 dígitos y solo números',
  }),
  email: Joi.string().email().allow('', null),
  interest_type: Joi.string().valid('tenis', 'ropa', 'general').default('general'),
  product_id: Joi.number().integer().positive().allow(null, ''),
  message: Joi.string().max(500).allow('', null),
});

module.exports = {
  createLeadSchema,
};
