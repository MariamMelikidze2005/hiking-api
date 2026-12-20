const http = require('http');
const express = require('express');
const session = require('express-session');
const connectDB = require('./config/db');
const trailsRouter = require('./routes/trails');
const authRouter = require('./routes/auth');
const reviewsRouter = require('./routes/reviews');
const hikesRouter = require('./routes/hikes');
const { notFound, errorHandler } = require('./middlewares/errors');
const { startSocket } = require('./realtime/socket');

const app = express();

app.use(express.json());

const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 }
});
app.use(sessionMiddleware);

app.use(express.static('public'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);
app.use('/api/trails', trailsRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/hikes', hikesRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT ?? 3000;

const server = http.createServer(app);
startSocket(server, sessionMiddleware);

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});