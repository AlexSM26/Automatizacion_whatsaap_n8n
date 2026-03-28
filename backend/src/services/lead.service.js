const LeadModel = require('../models/lead.model');
const ProductModel = require('../models/product.model');
const { sendLeadToN8n } = require('./n8n.service');

const registerLead = async (data) => {
  if (data.product_id) {
    const product = await ProductModel.getProductById(data.product_id);
    if (!product) {
      const error = new Error('El producto seleccionado no existe');
      error.statusCode = 400;
      throw error;
    }
  }

  const leadId = await LeadModel.createLead(data);
  const lead = await LeadModel.getLeadById(leadId);

  const automationResult = await sendLeadToN8n({
    type: 'lead.created',
    lead,
  });

  return {
    lead,
    automationResult,
  };
};

const listLeads = async () => LeadModel.getAllLeads();

const getLead = async (id) => {
  const lead = await LeadModel.getLeadById(id);
  if (!lead) {
    const error = new Error('Lead no encontrado');
    error.statusCode = 404;
    throw error;
  }

  return lead;
};

module.exports = {
  registerLead,
  listLeads,
  getLead,
};
