import { urlconstant } from '@/constants';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public body?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const payload = isJson ? await response.json().catch(() => ({})) : await response.text().catch(() => '');

  if (!response.ok) {
    const message = (isJson && (payload as any)?.message) || `Erreur ${response.status}: ${response.statusText}`;
    throw new ApiError(response.status, message, payload);
  }
  return payload as T;
}

const defaultInit: RequestInit = {
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
};

const buildUrl = (endpoint: string) =>
  endpoint.startsWith('http') ? endpoint : `${urlconstant}${endpoint}`;

export const api = {
  get: async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(buildUrl(endpoint), { ...defaultInit, method: 'GET' });
    return handleResponse<T>(response);
  },
  post: async <T>(endpoint: string, data?: unknown): Promise<T> => {
    const response = await fetch(buildUrl(endpoint), {
      ...defaultInit,
      method: 'POST',
      body: data !== undefined ? JSON.stringify(data) : undefined,
    });
    return handleResponse<T>(response);
  },
  put: async <T>(endpoint: string, data?: unknown): Promise<T> => {
    const response = await fetch(buildUrl(endpoint), {
      ...defaultInit,
      method: 'PUT',
      body: data !== undefined ? JSON.stringify(data) : undefined,
    });
    return handleResponse<T>(response);
  },
  delete: async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(buildUrl(endpoint), { ...defaultInit, method: 'DELETE' });
    return handleResponse<T>(response);
  },
};
