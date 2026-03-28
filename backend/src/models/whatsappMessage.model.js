const db = require('../config/db');

const createMessageLog = async (data) => {
  const [result] = await db.execute(
    `INSERT INTO whatsapp_messages (lead_id, wa_message_id, direction, content)
     VALUES (?, ?, ?, ?)`,
    [
      data.lead_id || null,
      data.wa_message_id || null,
      data.direction,
      data.content || null,
    ]
  );

  return result.insertId;
};

module.exports = {
  createMessageLog,
};
