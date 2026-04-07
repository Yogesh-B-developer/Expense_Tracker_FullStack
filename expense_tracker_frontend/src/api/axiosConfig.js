import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Create an Axios instance with base URL
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── REQUEST INTERCEPTOR ──────────────────────────────────────────
// Before every request: reads JWT from localStorage and attaches it
// to the Authorization header as "Bearer <token>"
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── RESPONSE INTERCEPTOR ─────────────────────────────────────────
// After every response:
// If 401 Unauthorized → token expired or invalid → clear and redirect to login
axiosInstance.interceptors.response.use(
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

// ─── AUTH API ─────────────────────────────────────────────────────
export const authAPI = {
  register: (data) => axiosInstance.post('/auth/register', data),
  login:    (data) => axiosInstance.post('/auth/login', data),
};

// ─── EXPENSE API ──────────────────────────────────────────────────
export const expenseAPI = {
  getAll:         ()           => axiosInstance.get('/expenses'),
  getById:        (id)         => axiosInstance.get(`/expenses/${id}`),
  create:         (data)       => axiosInstance.post('/expenses', data),
  update:         (id, data)   => axiosInstance.put(`/expenses/${id}`, data),
  delete:         (id)         => axiosInstance.delete(`/expenses/${id}`),
  getSummary:     ()           => axiosInstance.get('/expenses/summary'),
  getByCategory:  (category)   => axiosInstance.get(`/expenses/category/${category}`),
  getByDateRange: (start, end) => axiosInstance.get(`/expenses/date-range?startDate=${start}&endDate=${end}`),
};

export default axiosInstance;
