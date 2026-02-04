import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000 // 10 seconds timeout
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Handle response errors and normalize responses
api.interceptors.response.use(
  (response) => {
    // Normalize response format
    return {
      status: response.data.status || 'success',
      data: response.data.data || response.data,
      message: response.data.message || ''
    };
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
      return Promise.reject(new Error('Unauthorized. Please login again.'));
    }

    if (error.response?.status === 400) {
      const message = error.response.data?.message || 'Invalid request';
      return Promise.reject(new Error(message));
    }

    if (error.response?.status === 404) {
      return Promise.reject(new Error('Resource not found'));
    }

    if (error.response?.status === 409) {
      const message = error.response.data?.message || 'Conflict: Resource already exists';
      return Promise.reject(new Error(message));
    }

    if (error.response?.status === 500) {
      return Promise.reject(new Error('Server error. Please try again later.'));
    }

    if (error.request && !error.response) {
      return Promise.reject(new Error('Network error. Please check your connection.'));
    }

    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password, role) => api.post('/auth/register', { name, email, password, role }),
  getCurrentUser: () => api.get('/auth/me')
};

// Lead API
export const leadAPI = {
  getLeads: (filters = {}) => api.get('/leads', { params: filters }),
  getLead: (id) => api.get(`/leads/${id}`),
  createLead: (data) => api.post('/leads', data),
  updateLead: (id, data) => api.put(`/leads/${id}`, data),
  deleteLead: (id) => api.delete(`/leads/${id}`),
  addNote: (id, content) => api.post(`/leads/${id}/notes`, { content }),
  getStatistics: () => api.get('/leads/stats')
};

export default api;
