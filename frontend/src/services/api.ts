import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data: { email: string; password: string; confirmPassword: string; firstName: string; lastName: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data: { firstName?: string; lastName?: string; phone?: string; avatar?: string }) =>
    api.patch('/auth/profile', data),
};

// Banks API
export const banksAPI = {
  connect: (data: { bankName: string; institutionId: string; accessToken: string }) =>
    api.post('/banks/connect', data),
  list: () => api.get('/banks'),
  get: (id: string) => api.get(`/banks/${id}`),
  sync: (id: string) => api.post(`/banks/${id}/sync`),
  disconnect: (id: string) => api.delete(`/banks/${id}`),
};

// Accounts API
export const accountsAPI = {
  create: (data: { bankConnectionId: string; accountName: string; accountNumber: string; accountType: string }) =>
    api.post('/accounts', data),
  list: () => api.get('/accounts'),
  get: (id: string) => api.get(`/accounts/${id}`),
  update: (id: string, data: { accountName?: string; currency?: string }) =>
    api.put(`/accounts/${id}`, data),
  delete: (id: string) => api.delete(`/accounts/${id}`),
};

// Categories API
export const categoriesAPI = {
  list: () => api.get('/categories'),
  create: (data: { name: string; description?: string; color?: string; icon?: string }) =>
    api.post('/categories', data),
  get: (id: string) => api.get(`/categories/${id}`),
  update: (id: string, data: { name?: string; description?: string; color?: string; icon?: string }) =>
    api.put(`/categories/${id}`, data),
  delete: (id: string) => api.delete(`/categories/${id}`),
};

// Transactions API
export const transactionsAPI = {
  create: (data: { accountId: string; type: string; amount: number; description: string; categoryId?: string }) =>
    api.post('/transactions', data),
  list: (params?: { page?: number; limit?: number; type?: string }) =>
    api.get('/transactions', { params }),
  get: (id: string) => api.get(`/transactions/${id}`),
  update: (id: string, data: { description?: string; categoryId?: string; notes?: string }) =>
    api.patch(`/transactions/${id}`, data),
  delete: (id: string) => api.delete(`/transactions/${id}`),
  stats: () => api.get('/transactions/stats'),
};

export default api;
