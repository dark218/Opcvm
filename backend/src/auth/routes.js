const express = require('express');
const { authenticate, loginRateLimiter, passwordOpsRateLimiter } = require('./middleware');
const c = require('./controllers');

const router = express.Router();

router.post('/login', loginRateLimiter, c.login);
router.post('/refresh', c.refresh);
router.post('/logout', c.logout);
router.get('/me', authenticate(), c.me);

router.post('/request-set-password', passwordOpsRateLimiter, c.requestSetPassword);
router.post('/set-password', passwordOpsRateLimiter, c.setPassword);

router.post('/request-password-reset', passwordOpsRateLimiter, c.requestPasswordReset);
router.post('/reset-password', passwordOpsRateLimiter, c.resetPassword);

module.exports = router;
