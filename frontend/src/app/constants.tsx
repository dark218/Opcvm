const DEFAULT_API_URL = 'http://localhost:3005';
const API_URL = process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL;

const isDevelopment = typeof window !== 'undefined' && window.location.hostname === 'localhost';

const urlconstant = API_URL;
const urlstableconstant = 'https://api.stablecoin.chainsolutions.fr';
const urlsite = isDevelopment ? 'http://localhost:3000' : 'https://funds.chainsolutions.fr';
const urlconstantimage = `${API_URL}/uploads`;
const API_KEY_STABLECOIN = "A3zYKFdjlr1b9OxBrpjOpZHoLT7XJUs0S-pAkJRQZ5E";
const urlconstantpython = 'http://localhost:5000';

export { urlconstant, urlstableconstant, urlsite, urlconstantimage, API_KEY_STABLECOIN };
