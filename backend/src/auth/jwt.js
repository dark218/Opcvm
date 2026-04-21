const jwt = require('jsonwebtoken');

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || process.env.JWT_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const ACCESS_TTL = process.env.JWT_ACCESS_TTL || '15m';
const REFRESH_TTL = process.env.JWT_REFRESH_TTL || '7d';
const SETUP_TTL = process.env.SETUP_TOKEN_TTL || '24h';
const RESET_TTL = process.env.RESET_TOKEN_TTL || '1h';

if (!ACCESS_SECRET) throw new Error('JWT_ACCESS_SECRET manquant dans .env');
if (!REFRESH_SECRET) throw new Error('JWT_REFRESH_SECRET manquant dans .env');

const signAccess = (payload) =>
  jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_TTL });

const signRefresh = (payload) =>
  jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_TTL });

const signSetupToken = (payload) =>
  jwt.sign({ ...payload, purpose: 'setup' }, ACCESS_SECRET, { expiresIn: SETUP_TTL });

const signResetToken = (payload) =>
  jwt.sign({ ...payload, purpose: 'reset' }, ACCESS_SECRET, { expiresIn: RESET_TTL });

const verifyAccess = (token) => jwt.verify(token, ACCESS_SECRET);
const verifyRefresh = (token) => jwt.verify(token, REFRESH_SECRET);
const verifyPurposeToken = (token, purpose) => {
  const decoded = jwt.verify(token, ACCESS_SECRET);
  if (decoded.purpose !== purpose) {
    const err = new Error('Token purpose mismatch');
    err.name = 'JsonWebTokenError';
    throw err;
  }
  return decoded;
};

module.exports = {
  signAccess,
  signRefresh,
  signSetupToken,
  signResetToken,
  verifyAccess,
  verifyRefresh,
  verifyPurposeToken,
};
