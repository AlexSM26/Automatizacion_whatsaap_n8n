const router = require('express').Router();
const validate = require('../middlewares/validate.middleware');
const { createLead, getLeads, getLeadById } = require('../controllers/lead.controller');
const { createLeadSchema } = require('../validators/lead.validator');

router.get('/', getLeads);
router.get('/:id', getLeadById);
router.post('/', validate(createLeadSchema), createLead);

module.exports = router;
