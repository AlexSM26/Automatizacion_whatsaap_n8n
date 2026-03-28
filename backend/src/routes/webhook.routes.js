const router = require('express').Router();
const validate = require('../middlewares/validate.middleware');
const { stockLookup, logWhatsappMessage } = require('../controllers/webhook.controller');
const { stockLookupSchema } = require('../validators/webhook.validator');

router.post('/n8n/stock', validate(stockLookupSchema), stockLookup);
router.post('/n8n/whatsapp-log', logWhatsappMessage);

module.exports = router;
