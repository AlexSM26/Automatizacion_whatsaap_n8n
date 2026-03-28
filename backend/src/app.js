const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const categoryRoutes = require('./routes/category.routes');
const productRoutes = require('./routes/product.routes');
const leadRoutes = require('./routes/lead.routes');
const webhookRoutes = require('./routes/webhook.routes');
const errorMiddleware = require('./middlewares/error.middleware');
const env = require('./config/env');

const app = express();

app.use(cors({ origin: env.frontendUrl === '*' ? true : env.frontendUrl }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'API funcionando correctamente' });
});

app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/webhooks', webhookRoutes);

app.use((req, res) => {
  res.status(404).json({ ok: false, message: 'Ruta no encontrada' });
});

app.use(errorMiddleware);

module.exports = app;
