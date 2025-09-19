import axios from 'axios';

// URL base con tu IP real
const API_BASE_URL = 'http://34.224.68.62';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 segundos timeout
});

// Interceptor para requests
api.interceptors.request.use(
  (config) => {
    console.log('Making API request to:', config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para responses
api.interceptors.response.use(
  (response) => {
    console.log('API response received:', response.data);
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API para productos
export const productAPI = {
  getAll: () => api.get('/productos.php'),
  getById: (id) => api.get(`/productos.php?id=${id}`),
  create: (product) => api.post('/productos.php', product),
  update: (id, product) => api.put(`/productos.php?id=${id}`, product),
  delete: (id) => api.delete(`/productos.php?id=${id}`),
};

// API para clientes
export const customersAPI = {
  getAll: () => api.get('/clientes.php'),
  create: (customer) => api.post('/clientes.php', customer),
};

// API para ventas
export const salesAPI = {
  getAll: () => api.get('/ventas.php'),
  create: (sale) => api.post('/ventas.php', sale),
};

// Función para testear conexión
export const testConnection = () => api.get('/test.php');

export default api;