const db = require('../config/db');

const createLead = async (data) => {
  const [result] = await db.execute(
    `INSERT INTO leads (name, phone, email, interest_type, product_id, message, status, source)
     VALUES (?, ?, ?, ?, ?, ?, 'new', 'landing')`,
    [
      data.name,
      data.phone,
      data.email || null,
      data.interest_type,
      data.product_id || null,
      data.message || null,
    ]
  );

  return result.insertId;
};

const getAllLeads = async () => {
  const [rows] = await db.execute(
    `SELECT l.*, p.name AS product_name
     FROM leads l
     LEFT JOIN products p ON p.id = l.product_id
     ORDER BY l.id DESC`
  );
  return rows;
};

const getLeadById = async (id) => {
  const [rows] = await db.execute(
    `SELECT l.*, p.name AS product_name
     FROM leads l
     LEFT JOIN products p ON p.id = l.product_id
     WHERE l.id = ?`,
    [id]
  );

  return rows[0] || null;
};

module.exports = {
  createLead,
  getAllLeads,
  getLeadById,
};
