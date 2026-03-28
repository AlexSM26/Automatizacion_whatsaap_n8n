const CategoryModel = require('../models/category.model');
const { successResponse } = require('../utils/response');

const getCategories = async (req, res, next) => {
  try {
    const categories = await CategoryModel.getCategories();
    return successResponse(res, 200, 'Categorías obtenidas correctamente', { categories });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getCategories,
};
