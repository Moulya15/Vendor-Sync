import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const instance = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const login = (email, password) => {
  return instance.post('/auth/login', { email, password });
};

export const register = (userData, file) => {
  const formData = new FormData();
  for (const key in userData) {
    if (key === 'address' && typeof userData.address === 'object') {
      formData.append('address[street]', userData.address.street || '');
      formData.append('address[city]', userData.address.city || '');
      formData.append('address[state]', userData.address.state || '');
      formData.append('address[zipCode]', userData.address.zipCode || '');
    } else {
      formData.append(key, userData[key]);
    }
  }
  if (file) {
    formData.append('businessLicense', file);
  }
  // Do not manually set Content-Type; let axios set it automatically
  return axios.post(`${API_URL}/auth/register`, formData);
};

export const updateProfile = (profileData, file) => {
  const formData = new FormData();
  for (const key in profileData) {
    if (key === 'address' && typeof profileData.address === 'object') {
      formData.append('address[street]', profileData.address.street || '');
      formData.append('address[city]', profileData.address.city || '');
      formData.append('address[state]', profileData.address.state || '');
      formData.append('address[zipCode]', profileData.address.zipCode || '');
    } else {
      formData.append(key, profileData[key]);
    }
  }
  if (file) {
    formData.append('businessLicense', file);
  }
  return axios.put(`${API_URL}/auth/profile`, formData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('vendorsync_token')}`,
    }
  });
};

export const changePassword = (passwords) => {
  return instance.post('/auth/change-password', passwords, {
    headers: { Authorization: `Bearer ${localStorage.getItem('vendorsync_token')}` }
  });
};
