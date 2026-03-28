const db = require('../config/db');

const getCategories = async () => {
  const [rows] = await db.execute('SELECT id, name FROM categories ORDER BY name ASC');
  return rows;
};

module.exports = {
  getCategories,
};
