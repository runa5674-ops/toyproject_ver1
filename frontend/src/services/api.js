import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// Transaction APIs
export const transactionAPI = {
  create: (data) => api.post('/transactions', data),
  getAll: (params) => api.get('/transactions', { params }),
  getById: (id) => api.get(`/transactions/${id}`),
  delete: (id) => api.delete(`/transactions/${id}`),
};

// Allowance APIs
export const allowanceAPI = {
  create: (data) => api.post('/allowances', data),
  getAll: (params) => api.get('/allowances', { params }),
  getReceived: (params) => api.get('/allowances/received', { params }),
  getGiven: (params) => api.get('/allowances/given', { params }),
};

// Balance API
export const balanceAPI = {
  get: () => api.get('/balance'),
};

// Users API
export const usersAPI = {
  getFamilyMembers: () => api.get('/users/family'),
};

export default api;

