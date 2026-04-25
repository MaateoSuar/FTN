import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
};

export const swimmersAPI = {
  getAll: (params) => api.get('/swimmers', { params }),
  getOne: (id) => api.get(`/swimmers/${id}`),
  getStats: (id) => api.get(`/swimmers/${id}/stats`),
  create: (data) => api.post('/swimmers', data),
  update: (id, data) => api.put(`/swimmers/${id}`, data),
  delete: (id) => api.delete(`/swimmers/${id}`),
};

export const clubsAPI = {
  getAll: () => api.get('/clubs'),
  getOne: (id) => api.get(`/clubs/${id}`),
  getStats: (id) => api.get(`/clubs/${id}/stats`),
  create: (data) => api.post('/clubs', data),
  update: (id, data) => api.put(`/clubs/${id}`, data),
  delete: (id) => api.delete(`/clubs/${id}`),
};

export const competitionsAPI = {
  getAll: (params) => api.get('/competitions', { params }),
  getOne: (id) => api.get(`/competitions/${id}`),
  getStats: (id) => api.get(`/competitions/${id}/stats`),
  create: (data) => api.post('/competitions', data),
  update: (id, data) => api.put(`/competitions/${id}`, data),
  delete: (id) => api.delete(`/competitions/${id}`),
};

export const resultsAPI = {
  getAll: (params) => api.get('/results', { params }),
  create: (data) => api.post('/results', data),
  update: (id, data) => api.put(`/results/${id}`, data),
  delete: (id) => api.delete(`/results/${id}`),
};

export const recordsAPI = {
  getAll: (params) => api.get('/records', { params }),
  getGrouped: () => api.get('/records/grouped'),
  getByCategory: (category) => api.get(`/records/category/${category}`),
};

export const rankingsAPI = {
  getAll: (params) => api.get('/rankings', { params }),
  getOne: (id) => api.get(`/rankings/${id}`),
  generate: (data) => api.post('/rankings/generate', data),
};

export const categoriesAPI = {
  getAll: () => api.get('/categories'),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const eventsAPI = {
  getAll: (params) => api.get('/events', { params }),
  create: (data) => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  delete: (id) => api.delete(`/events/${id}`),
};

export default api;
