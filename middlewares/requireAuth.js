const { HttpError } = require('./errors');

function requireAuth(req, res, next) {
  const id = req.get('x-user-id');
  if (!id) throw new HttpError(401, 'Login required');
  req.user = { id, role: req.get('x-user-role') ?? 'user' };
  next();
}

module.exports = requireAuth;