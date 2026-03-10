import axios, { AxiosInstance, AxiosError } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  register: (data: { name: string; email: string; password: string; adminSecret: string }) =>
    apiClient.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    apiClient.post('/auth/login', data),
  getMe: () => apiClient.get('/auth/me'),
};

// Blogs API
export const blogsApi = {
  getAll: (params?: { category?: string; search?: string; page?: number; limit?: number }) =>
    apiClient.get('/blogs', { params }),
  getBySlug: (slug: string) => apiClient.get(`/blogs/${slug}`),
  getCategories: () => apiClient.get('/blogs/categories'),
  create: (data: any) => apiClient.post('/blogs', data),
  update: (id: number, data: any) => apiClient.put(`/blogs/${id}`, data),
  delete: (id: number) => apiClient.delete(`/blogs/${id}`),
};

// Projects API
export const projectsApi = {
  getAll: (params?: { category?: string; featured?: boolean; page?: number; limit?: number }) =>
    apiClient.get('/projects', { params }),
  getById: (id: number) => apiClient.get(`/projects/${id}`),
  getCategories: () => apiClient.get('/projects/categories'),
  create: (data: any) => apiClient.post('/projects', data),
  update: (id: number, data: any) => apiClient.put(`/projects/${id}`, data),
  delete: (id: number) => apiClient.delete(`/projects/${id}`),
};

// Products API
export const productsApi = {
  getAll: (params?: { category?: string; featured?: boolean; page?: number; limit?: number }) =>
    apiClient.get('/products', { params }),
  getById: (id: number) => apiClient.get(`/products/${id}`),
  getCategories: () => apiClient.get('/products/categories'),
  create: (data: any) => apiClient.post('/products', data),
  update: (id: number, data: any) => apiClient.put(`/products/${id}`, data),
  delete: (id: number) => apiClient.delete(`/products/${id}`),
};

// Messages API
export const messagesApi = {
  submitContact: (data: { name: string; email: string; message: string }) =>
    apiClient.post('/messages/contact', data),
  getAll: (params?: { read?: boolean; page?: number; limit?: number }) =>
    apiClient.get('/messages', { params }),
  getStats: () => apiClient.get('/messages/stats'),
  markAsRead: (id: number) => apiClient.patch(`/messages/${id}/read`),
  delete: (id: number) => apiClient.delete(`/messages/${id}`),
};

export default apiClient;
