import axios from 'axios';

// Instancia de axios. Gracias al proxy de Vite, las peticiones a /api van al backend.
const api = axios.create({ baseURL: '/api' });

// Antes de cada petición, agrega el token JWT guardado (si existe).
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
