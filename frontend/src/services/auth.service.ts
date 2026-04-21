import { api } from './api';

export interface AuthUser {
  id: number;
  email: string;
  nom?: string;
  prenoms?: string;
  denomination?: string;
  pays?: string;
  typeusers?: string;
  typeusers_id: string;
  active: number;
  last_login_at?: string;
}

export interface AuthResponse {
  code: number;
  data: { user: AuthUser };
}

export interface SimpleResponse {
  code: number;
  message?: string;
}

export const authService = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/api/auth/login', { email, password }),

  refresh: () =>
    api.post<AuthResponse>('/api/auth/refresh'),

  logout: () =>
    api.post<SimpleResponse>('/api/auth/logout'),

  me: () =>
    api.get<AuthResponse>('/api/auth/me'),

  requestSetPassword: (email: string) =>
    api.post<SimpleResponse>('/api/auth/request-set-password', { email }),

  setPassword: (token: string, password: string) =>
    api.post<SimpleResponse>('/api/auth/set-password', { token, password }),

  requestPasswordReset: (email: string) =>
    api.post<SimpleResponse>('/api/auth/request-password-reset', { email }),

  resetPassword: (token: string, password: string) =>
    api.post<SimpleResponse>('/api/auth/reset-password', { token, password }),
};

export const homeForRole = (typeusers_id: string | number, user: AuthUser) => {
  const role = String(typeusers_id);
  switch (role) {
    case '0': return `/panel/admin/home?id=${user.id}`;
    case '1': return `/panel/portefeuille/home?id=${user.id}`;
    case '2': return `/panel/societegestionpanel/pagehome?id=${user.denomination ?? user.id}`;
    case '5': return `/payspanel/pagehome?id=${user.pays ?? user.id}`;
    default:  return '/accueil';
  }
};

export const setLegacyLocalStorage = (user: AuthUser) => {
  if (typeof window === 'undefined') return;
  const role = String(user.typeusers_id);
  const legacyId = role === '2' ? (user.denomination ?? user.id) : user.id;
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('userId', String(legacyId));
  localStorage.setItem('userRole', role);
};

export const clearLegacyLocalStorage = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('userId');
  localStorage.removeItem('userRole');
};
