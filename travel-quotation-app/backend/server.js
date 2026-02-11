const express = require('express');
const cors = require('cors');

const clientsRouter = require('./routes/clients');
const packagesRouter = require('./routes/packages');
const quotationsRouter = require('./routes/quotations');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/clients', clientsRouter);
app.use('/api/packages', packagesRouter);
app.use('/api/quotations', quotationsRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend listening on port ${port}`);
});
