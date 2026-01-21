import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Use your actual API URL - for development, use your local IP address
const API_BASE_URL = 'http://192.168.29.33:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      console.log('API Request:', {
        url: config.url,
        method: config.method,
        hasToken: !!token,
        baseURL: config.baseURL
      });
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting auth token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid, remove from storage
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('userData');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/users/register', userData),
  login: (credentials) => api.post('/users/login', credentials),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (userData) => api.put('/users/profile', userData),
};

// Complaints API
export const complaintsAPI = {
  create: (complaintData) => {
    const formData = new FormData();
    formData.append('category', complaintData.category);
    formData.append('description', complaintData.description);
    formData.append('location', complaintData.location);
    
    // Handle multiple images
    if (complaintData.images && complaintData.images.length > 0) {
      complaintData.images.forEach((image, index) => {
        formData.append('images', {
          uri: image.uri,
          type: image.type || 'image/jpeg',
          name: image.name || `complaint-image-${index + 1}.jpg`,
        });
      });
    }

    return api.post('/complaints', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getMyComplaints: (page = 1) => api.get(`/complaints/my-complaints?page=${page}`),
  getAll: (page = 1, filters = {}) => {
    const params = new URLSearchParams({ page: page.toString() });
    if (filters.category) params.append('category', filters.category);
    if (filters.status) params.append('status', filters.status);
    return api.get(`/complaints/all?${params.toString()}`);
  },
  getById: (id) => api.get(`/complaints/${id}`),
  updateStatus: (id, status) => api.put(`/complaints/${id}/status`, { status }),
};

export default api;