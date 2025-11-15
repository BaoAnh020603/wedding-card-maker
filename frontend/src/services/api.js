import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor để thêm token vào mọi request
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

// Interceptor xử lý lỗi
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me'),
};

// Template APIs
export const templateAPI = {
  getAll: (category) => api.get('/templates', { params: { category } }),
  getById: (id) => api.get(`/templates/${id}`),
  create: (data) => api.post('/templates', data),
};

// Card APIs
export const cardAPI = {
  create: (data) => api.post('/cards', data),
  getAll: () => api.get('/cards'),
  getById: (id) => api.get(`/cards/${id}`),
  update: (id, data) => api.put(`/cards/${id}`, data),
  delete: (id) => api.delete(`/cards/${id}`),
  uploadImage: (formData) => 
    api.post('/cards/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export default api;