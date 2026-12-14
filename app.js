const express = require('express');
const connectDB = require('./config/db');
const trailsRouter = require('./routes/trails');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/trails', trailsRouter);
const PORT = process.env.PORT ?? 3000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
});