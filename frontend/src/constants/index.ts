const DEFAULT_API_URL = 'http://localhost:3005';
const API_URL = process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL;

const isDevelopment = typeof window !== 'undefined' && window.location.hostname === 'localhost';

export const config = {
  api: {
    baseUrl: API_URL,
    stablecoin: 'https://api.stablecoin.chainsolutions.fr',
    images: `${API_URL}/uploads`,
    python: 'http://localhost:5000',
  },
  site: {
    url: isDevelopment ? 'http://localhost:3000' : 'https://funds.chainsolutions.fr',
  },
  keys: {
    stablecoin: 'A3zYKFdjlr1b9OxBrpjOpZHoLT7XJUs0S-pAkJRQZ5E',
  },
} as const;

export const urlconstant = config.api.baseUrl;
export const urlstableconstant = config.api.stablecoin;
export const urlsite = config.site.url;
export const urlconstantimage = config.api.images;
export const API_KEY_STABLECOIN = config.keys.stablecoin;
export const urlconstantpython = config.api.python;
