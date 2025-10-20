export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const API_ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/api/auth/login`,
    register: `${API_BASE_URL}/api/auth/register`,
    me: `${API_BASE_URL}/api/auth/me`,
  },
  loans: {
    getAll: `${API_BASE_URL}/api/loans`,
    getOne: (id: number) => `${API_BASE_URL}/api/loans/${id}`,
    create: `${API_BASE_URL}/api/loans`,
    update: (id: number) => `${API_BASE_URL}/api/loans/${id}`,
    delete: (id: number) => `${API_BASE_URL}/api/loans/${id}`,
  }
};