const ProductService = require('../services/product.service');
const { successResponse } = require('../utils/response');

const getProducts = async (req, res, next) => {
  try {
    const products = await ProductService.listProducts(req.query);
    return successResponse(res, 200, 'Productos obtenidos correctamente', { products });
  } catch (error) {
    return next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await ProductService.getProduct(Number(req.params.id));
    return successResponse(res, 200, 'Producto obtenido correctamente', { product });
  } catch (error) {
    return next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const product = await ProductService.createProduct(req.body);
    return successResponse(res, 201, 'Producto creado correctamente', { product });
  } catch (error) {
    return next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await ProductService.updateProduct(Number(req.params.id), req.body);
    return successResponse(res, 200, 'Producto actualizado correctamente', { product });
  } catch (error) {
    return next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    await ProductService.removeProduct(Number(req.params.id));
    return successResponse(res, 200, 'Producto eliminado correctamente');
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
