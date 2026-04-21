const rateLimit = require('express-rate-limit');
const { users } = require('../db/sequelize');
const { verifyAccess } = require('./jwt');
const { ACCESS_COOKIE } = require('./cookies');

const MAX_FAILED = 5;
const LOCK_MINUTES = 15;

const readAccessToken = (req) => {
  if (req.cookies && req.cookies[ACCESS_COOKIE]) return req.cookies[ACCESS_COOKIE];
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) return header.slice(7);
  return null;
};

const authenticate = (options = {}) => async (req, res, next) => {
  const token = readAccessToken(req);
  if (!token) return res.status(401).json({ code: 401, message: 'Authentification requise' });

  try {
    const decoded = verifyAccess(token);
    const user = await users.findOne({ where: { id: decoded.sub } });
    if (!user || Number(user.active) !== 1) {
      return res.status(401).json({ code: 401, message: 'Compte inactif ou introuvable' });
    }
    if (options.roles && !options.roles.includes(String(user.typeusers_id))) {
      return res.status(403).json({ code: 403, message: 'Accès refusé' });
    }
    req.auth = {
      id: user.id,
      email: user.email,
      typeusers_id: user.typeusers_id,
    };
    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ code: 401, message: 'Token invalide ou expiré' });
  }
};

const requireRole = (...roles) => authenticate({ roles: roles.map(String) });

const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { code: 429, message: 'Trop de tentatives, réessayez plus tard' },
});

const passwordOpsRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { code: 429, message: 'Trop de demandes, réessayez plus tard' },
});

const isLocked = (user) => user.locked_until && new Date(user.locked_until) > new Date();

const registerFailure = async (user) => {
  const failed = (user.failed_attempts || 0) + 1;
  const patch = { failed_attempts: failed };
  if (failed >= MAX_FAILED) {
    patch.locked_until = new Date(Date.now() + LOCK_MINUTES * 60 * 1000);
    patch.failed_attempts = 0;
  }
  await user.update(patch);
};

const resetFailures = async (user) => {
  if (user.failed_attempts || user.locked_until) {
    await user.update({ failed_attempts: 0, locked_until: null });
  }
};

module.exports = {
  authenticate,
  requireRole,
  loginRateLimiter,
  passwordOpsRateLimiter,
  isLocked,
  registerFailure,
  resetFailures,
  MAX_FAILED,
  LOCK_MINUTES,
};
