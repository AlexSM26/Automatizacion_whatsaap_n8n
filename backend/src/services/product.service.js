const ProductModel = require('../models/product.model');

const listProducts = async (query) => {
  const featured = query.featured === 'true' ? true : query.featured === 'false' ? false : undefined;
  return ProductModel.getAllProducts({ featured });
};

const getProduct = async (id) => {
  const product = await ProductModel.getProductById(id);
  if (!product) {
    const error = new Error('Producto no encontrado');
    error.statusCode = 404;
    throw error;
  }

  return product;
};

const createProduct = async (data) => {
  const id = await ProductModel.createProduct(data);
  return ProductModel.getProductById(id);
};

const updateProduct = async (id, data) => {
  const exists = await ProductModel.getProductById(id);
  if (!exists) {
    const error = new Error('Producto no encontrado');
    error.statusCode = 404;
    throw error;
  }

  await ProductModel.updateProduct(id, data);
  return ProductModel.getProductById(id);
};

const removeProduct = async (id) => {
  const exists = await ProductModel.getProductById(id);
  if (!exists) {
    const error = new Error('Producto no encontrado');
    error.statusCode = 404;
    throw error;
  }

  await ProductModel.deleteProduct(id);
};

const searchStock = async (productName) => {
  return ProductModel.findByNameOrKeyword(productName);
};

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  removeProduct,
  searchStock,
};
