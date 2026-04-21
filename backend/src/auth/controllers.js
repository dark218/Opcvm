const bcrypt = require('bcrypt');
const crypto = require('crypto');
const { users } = require('../db/sequelize');
const {
  signAccess, signRefresh, signSetupToken, signResetToken,
  verifyRefresh, verifyPurposeToken,
} = require('./jwt');
const { setAuthCookies, clearAuthCookies, REFRESH_COOKIE } = require('./cookies');
const { sendSetupPasswordEmail, sendResetPasswordEmail } = require('./mailer');
const { isLocked, registerFailure, resetFailures, LOCK_MINUTES } = require('./middleware');

const BCRYPT_ROUNDS = 12;
const MIN_PASSWORD_LEN = 8;

const publicUser = (user) => ({
  id: user.id,
  email: user.email,
  nom: user.nom,
  prenoms: user.prenoms,
  denomination: user.denomination,
  pays: user.pays,
  typeusers: user.typeusers,
  typeusers_id: user.typeusers_id,
  active: user.active,
  last_login_at: user.last_login_at,
});

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

const issueSession = async (user, res) => {
  const payload = { sub: user.id, role: String(user.typeusers_id) };
  const accessToken = signAccess(payload);
  const refreshToken = signRefresh(payload);
  await user.update({
    refresh_token_hash: hashToken(refreshToken),
    last_login_at: new Date(),
  });
  setAuthCookies(res, { accessToken, refreshToken });
  return { accessToken, refreshToken };
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ code: 400, message: 'Email et mot de passe requis' });
    }
    const user = await users.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ code: 401, message: 'Identifiants invalides' });
    }
    if (isLocked(user)) {
      return res.status(423).json({
        code: 423,
        message: `Compte verrouillé. Réessayez dans ${LOCK_MINUTES} minutes.`,
      });
    }
    if (Number(user.active) !== 1) {
      return res.status(403).json({ code: 403, message: 'Compte inactif' });
    }
    if (!user.password) {
      return res.status(409).json({
        code: 409,
        message: "Aucun mot de passe défini. Utilisez 'Mot de passe oublié' pour en créer un.",
      });
    }
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      await registerFailure(user);
      return res.status(401).json({ code: 401, message: 'Identifiants invalides' });
    }
    await resetFailures(user);
    await issueSession(user, res);
    return res.json({ code: 200, data: { user: publicUser(user) } });
  } catch (err) {
    console.error('[auth/login]', err);
    return res.status(500).json({ code: 500, message: 'Erreur serveur' });
  }
};

const refresh = async (req, res) => {
  try {
    const token = req.cookies && req.cookies[REFRESH_COOKIE];
    if (!token) return res.status(401).json({ code: 401, message: 'Refresh manquant' });

    let decoded;
    try { decoded = verifyRefresh(token); }
    catch { return res.status(401).json({ code: 401, message: 'Refresh invalide' }); }

    const user = await users.findOne({ where: { id: decoded.sub } });
    if (!user || Number(user.active) !== 1) {
      clearAuthCookies(res);
      return res.status(401).json({ code: 401, message: 'Compte inactif' });
    }
    if (user.refresh_token_hash !== hashToken(token)) {
      clearAuthCookies(res);
      return res.status(401).json({ code: 401, message: 'Refresh révoqué' });
    }
    await issueSession(user, res);
    return res.json({ code: 200, data: { user: publicUser(user) } });
  } catch (err) {
    console.error('[auth/refresh]', err);
    return res.status(500).json({ code: 500, message: 'Erreur serveur' });
  }
};

const logout = async (req, res) => {
  try {
    const token = req.cookies && req.cookies[REFRESH_COOKIE];
    if (token) {
      try {
        const decoded = verifyRefresh(token);
        const user = await users.findOne({ where: { id: decoded.sub } });
        if (user) await user.update({ refresh_token_hash: null });
      } catch (_) { /* token invalide: on ignore */ }
    }
    clearAuthCookies(res);
    return res.json({ code: 200, message: 'Déconnecté' });
  } catch (err) {
    console.error('[auth/logout]', err);
    clearAuthCookies(res);
    return res.json({ code: 200, message: 'Déconnecté' });
  }
};

const me = async (req, res) => {
  return res.json({ code: 200, data: { user: publicUser(req.user) } });
};

const requestSetPassword = async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email) return res.status(400).json({ code: 400, message: 'Email requis' });

    const user = await users.findOne({ where: { email } });
    if (user && Number(user.active) === 1) {
      const token = signSetupToken({ sub: user.id });
      await user.update({
        reset_token_hash: hashToken(token),
        reset_token_expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
      });
      const url = `${process.env.FRONTEND_URL}/auth/set-password?token=${token}`;
      try { await sendSetupPasswordEmail({ to: email, url }); }
      catch (e) { console.error('[mailer]', e); }
    }
    return res.json({
      code: 200,
      message: 'Si cet email est associé à un compte actif, un lien a été envoyé.',
    });
  } catch (err) {
    console.error('[auth/request-set-password]', err);
    return res.status(500).json({ code: 500, message: 'Erreur serveur' });
  }
};

const setPassword = async (req, res) => {
  try {
    const { token, password } = req.body || {};
    if (!token || !password) {
      return res.status(400).json({ code: 400, message: 'Token et mot de passe requis' });
    }
    if (password.length < MIN_PASSWORD_LEN) {
      return res.status(400).json({
        code: 400, message: `Le mot de passe doit faire au moins ${MIN_PASSWORD_LEN} caractères`,
      });
    }

    let decoded;
    try { decoded = verifyPurposeToken(token, 'setup'); }
    catch { return res.status(400).json({ code: 400, message: 'Lien invalide ou expiré' }); }

    const user = await users.findOne({ where: { id: decoded.sub } });
    if (!user || user.reset_token_hash !== hashToken(token)) {
      return res.status(400).json({ code: 400, message: 'Lien invalide ou déjà utilisé' });
    }

    const hash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    await user.update({
      password: hash,
      password_set_at: new Date(),
      reset_token_hash: null,
      reset_token_expires: null,
      failed_attempts: 0,
      locked_until: null,
    });
    return res.json({ code: 200, message: 'Mot de passe défini' });
  } catch (err) {
    console.error('[auth/set-password]', err);
    return res.status(500).json({ code: 500, message: 'Erreur serveur' });
  }
};

const requestPasswordReset = async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email) return res.status(400).json({ code: 400, message: 'Email requis' });

    const user = await users.findOne({ where: { email } });
    if (user && Number(user.active) === 1) {
      const token = signResetToken({ sub: user.id });
      await user.update({
        reset_token_hash: hashToken(token),
        reset_token_expires: new Date(Date.now() + 60 * 60 * 1000),
      });
      const url = `${process.env.FRONTEND_URL}/auth/reset-password?token=${token}`;
      try { await sendResetPasswordEmail({ to: email, url }); }
      catch (e) { console.error('[mailer]', e); }
    }
    return res.json({
      code: 200,
      message: 'Si cet email est associé à un compte actif, un lien a été envoyé.',
    });
  } catch (err) {
    console.error('[auth/request-password-reset]', err);
    return res.status(500).json({ code: 500, message: 'Erreur serveur' });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body || {};
    if (!token || !password) {
      return res.status(400).json({ code: 400, message: 'Token et mot de passe requis' });
    }
    if (password.length < MIN_PASSWORD_LEN) {
      return res.status(400).json({
        code: 400, message: `Le mot de passe doit faire au moins ${MIN_PASSWORD_LEN} caractères`,
      });
    }

    let decoded;
    try { decoded = verifyPurposeToken(token, 'reset'); }
    catch { return res.status(400).json({ code: 400, message: 'Lien invalide ou expiré' }); }

    const user = await users.findOne({ where: { id: decoded.sub } });
    if (!user || user.reset_token_hash !== hashToken(token)) {
      return res.status(400).json({ code: 400, message: 'Lien invalide ou déjà utilisé' });
    }

    const hash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    await user.update({
      password: hash,
      password_set_at: new Date(),
      reset_token_hash: null,
      reset_token_expires: null,
      failed_attempts: 0,
      locked_until: null,
      refresh_token_hash: null,
    });
    return res.json({ code: 200, message: 'Mot de passe réinitialisé' });
  } catch (err) {
    console.error('[auth/reset-password]', err);
    return res.status(500).json({ code: 500, message: 'Erreur serveur' });
  }
};

module.exports = {
  login,
  logout,
  refresh,
  me,
  requestSetPassword,
  setPassword,
  requestPasswordReset,
  resetPassword,
};
