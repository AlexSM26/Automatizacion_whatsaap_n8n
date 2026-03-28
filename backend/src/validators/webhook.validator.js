const Joi = require('joi');

const stockLookupSchema = Joi.object({
  productName: Joi.string().min(2).max(100).required(),
});

module.exports = {
  stockLookupSchema,
};
