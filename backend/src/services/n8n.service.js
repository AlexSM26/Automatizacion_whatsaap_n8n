const axios = require('axios');
const env = require('../config/env');

const sendLeadToN8n = async (payload) => {
  if (!env.n8n.leadWebhookUrl) {
    return { skipped: true, reason: 'N8N_LEAD_WEBHOOK_URL no configurado' };
  }

  const response = await axios.post(env.n8n.leadWebhookUrl, payload, {
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': env.n8n.apiSecret,
    },
    timeout: 15000,
  });

  return {
    skipped: false,
    status: response.status,
    data: response.data,
  };
};

module.exports = {
  sendLeadToN8n,
};
