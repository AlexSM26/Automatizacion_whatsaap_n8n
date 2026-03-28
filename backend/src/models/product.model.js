const db = require('../config/db');

const getAllProducts = async ({ featured } = {}) => {
  let query = `
    SELECT p.id, p.name, p.description, p.price, p.stock, p.size, p.image_url, p.featured,
           c.name AS category
    FROM products p
    LEFT JOIN categories c ON c.id = p.category_id
  `;
  const params = [];

  if (typeof featured !== 'undefined') {
    query += ' WHERE p.featured = ?';
    params.push(featured ? 1 : 0);
  }

  query += ' ORDER BY p.id DESC';

  const [rows] = await db.execute(query, params);
  return rows;
};

const getProductById = async (id) => {
  const [rows] = await db.execute(
    `SELECT p.id, p.name, p.description, p.price, p.stock, p.size, p.image_url, p.featured,
            p.category_id, c.name AS category
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.id = ?`,
    [id]
  );

  return rows[0] || null;
};

const createProduct = async (data) => {
  const [result] = await db.execute(
    `INSERT INTO products (name, description, price, stock, size, image_url, category_id, featured)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.name,
      data.description || null,
      data.price,
      data.stock,
      data.size || null,
      data.image_url || null,
      data.category_id || null,
      data.featured ? 1 : 0,
    ]
  );

  return result.insertId;
};

const updateProduct = async (id, data) => {
  const fields = [];
  const values = [];

  Object.entries(data).forEach(([key, value]) => {
    fields.push(`${key} = ?`);
    if (key === 'featured') {
      values.push(value ? 1 : 0);
    } else {
      values.push(value === '' ? null : value);
    }
  });

  values.push(id);

  const [result] = await db.execute(
    `UPDATE products SET ${fields.join(', ')} WHERE id = ?`,
    values
  );

  return result.affectedRows > 0;
};

const deleteProduct = async (id) => {
  const [result] = await db.execute('DELETE FROM products WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

const findByNameOrKeyword = async (keyword) => {
  const normalized = `%${keyword.trim()}%`;
  const [rows] = await db.execute(
    `SELECT id, name, price, stock, size
     FROM products
     WHERE name LIKE ? OR description LIKE ?
     ORDER BY stock DESC, name ASC`,
    [normalized, normalized]
  );

  return rows;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  findByNameOrKeyword,
};
