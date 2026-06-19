import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data)
};

export const calorieAPI = {
  createLog: (data) => api.post('/calorie-logs', data),
  getLogs: (params) => api.get('/calorie-logs', { params }),
  getTodayLog: () => api.get('/calorie-logs/today'),
  updateLog: (id, data) => api.put(`/calorie-logs/${id}`, data),
  deleteLog: (id) => api.delete(`/calorie-logs/${id}`)
};

export const nutritionAPI = {
  search: (query) => api.get('/nutrition/search', { params: { query } }),
  getAll: () => api.get('/nutrition'),
  addFood: (data) => api.post('/nutrition', data)
};

export const workoutAPI = {
  generateWorkout: (data) => api.post('/workouts/generate', data),
  getWorkouts: () => api.get('/workouts'),
  getWorkoutById: (id) => api.get(`/workouts/${id}`),
  deleteWorkout: (id) => api.delete(`/workouts/${id}`)
};

export default api;
