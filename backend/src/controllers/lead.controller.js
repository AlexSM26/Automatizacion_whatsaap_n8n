const LeadService = require('../services/lead.service');
const { successResponse } = require('../utils/response');

const createLead = async (req, res, next) => {
  try {
    const result = await LeadService.registerLead(req.body);
    return successResponse(res, 201, 'Lead registrado correctamente y enviado a automatización', result);
  } catch (error) {
    return next(error);
  }
};

const getLeads = async (req, res, next) => {
  try {
    const leads = await LeadService.listLeads();
    return successResponse(res, 200, 'Leads obtenidos correctamente', { leads });
  } catch (error) {
    return next(error);
  }
};

const getLeadById = async (req, res, next) => {
  try {
    const lead = await LeadService.getLead(Number(req.params.id));
    return successResponse(res, 200, 'Lead obtenido correctamente', { lead });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createLead,
  getLeads,
  getLeadById,
};
