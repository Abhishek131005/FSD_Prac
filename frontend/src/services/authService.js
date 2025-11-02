import api from './api';

// Signup
export const signup = async (userData) => {
  const response = await api.post('/api/auth/signup', userData);
  return response.data;
};

// Login
export const login = async (credentials) => {
  const response = await api.post('/api/auth/login', credentials);
  return response.data;
};

// Get Profile
export const getProfile = async () => {
  const response = await api.get('/api/auth/profile');
  return response.data;
};

// Update Profile
export const updateProfile = async (userData) => {
  const response = await api.put('/api/auth/profile', userData);
  return response.data;
};
