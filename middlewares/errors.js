class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function notFound(req, res, next) {
  next(new HttpError(404, 'Route not found'));
}

function errorHandler(err, req, res, next) {
  if (err.name === 'CastError') err = new HttpError(400, 'Invalid id');
  else if (err.name === 'ValidationError') err = new HttpError(400, err.message);
  else if (err.code === 11000) err = new HttpError(409, 'Already exists');

  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Internal error' : err.message });
}

module.exports = { HttpError, notFound, errorHandler };