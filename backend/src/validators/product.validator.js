const Joi = require('joi');

const createProductSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().allow('', null),
  price: Joi.number().min(0).required(),
  stock: Joi.number().integer().min(0).required(),
  size: Joi.string().max(20).allow('', null),
  image_url: Joi.string().uri().allow('', null),
  category_id: Joi.number().integer().positive().allow(null),
  featured: Joi.boolean().default(false),
});

const updateProductSchema = Joi.object({
  name: Joi.string().min(3).max(100),
  description: Joi.string().allow('', null),
  price: Joi.number().min(0),
  stock: Joi.number().integer().min(0),
  size: Joi.string().max(20).allow('', null),
  image_url: Joi.string().uri().allow('', null),
  category_id: Joi.number().integer().positive().allow(null),
  featured: Joi.boolean(),
}).min(1);

module.exports = {
  createProductSchema,
  updateProductSchema,
};
