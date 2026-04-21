const SECURE = String(process.env.COOKIE_SECURE).toLowerCase() === 'true';
const SAMESITE = process.env.COOKIE_SAMESITE || 'lax';
const DOMAIN = process.env.COOKIE_DOMAIN || undefined;

const ACCESS_COOKIE = 'access_token';
const REFRESH_COOKIE = 'refresh_token';

const ACCESS_MAX_AGE = 15 * 60 * 1000;          // 15 minutes
const REFRESH_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 jours

const baseOptions = () => ({
  httpOnly: true,
  secure: SECURE,
  sameSite: SAMESITE,
  domain: DOMAIN,
  path: '/',
});

const accessOptions = () => ({ ...baseOptions(), maxAge: ACCESS_MAX_AGE });
const refreshOptions = () => ({ ...baseOptions(), maxAge: REFRESH_MAX_AGE });

const setAuthCookies = (res, { accessToken, refreshToken }) => {
  res.cookie(ACCESS_COOKIE, accessToken, accessOptions());
  res.cookie(REFRESH_COOKIE, refreshToken, refreshOptions());
};

const clearAuthCookies = (res) => {
  res.clearCookie(ACCESS_COOKIE, { ...baseOptions(), maxAge: 0 });
  res.clearCookie(REFRESH_COOKIE, { ...baseOptions(), maxAge: 0 });
};

module.exports = {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  setAuthCookies,
  clearAuthCookies,
};
