const { HttpError } = require('./errors');

function requireAuth(req, res, next) {

  
  if (!req.session.user)throw new HttpError(401, 'Login required');;
  req.user = req.session.user;
  next();

}

module.exports = requireAuth;