import axios from 'axios';

// Membuat instance axios dengan konfigurasi dasar
const api = axios.create({
  // baseURL akan diambil dari environment variable, misalnya VITE_API_URL
  // atau menggunakan default URL sementara jika belum ada
  baseURL: import.meta.env.VITE_API_URL || 'https://api.example.com',
  timeout: 10000, // Timeout dalam 10 detik
  headers: {
    'Content-Type': 'application/json',
    // 'Authorization': `Bearer ${token}` // Jika butuh token
  },
});

// Interceptor untuk request (sebelum request dikirim)
api.interceptors.request.use(
  (config) => {
    // Anda dapat menambahkan token login di sini
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers['Authorization'] = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor untuk response (setelah response diterima)
api.interceptors.response.use(
  (response) => {
    // Menangani response data secara langsung
    return response.data;
  },
  (error) => {
    // Menangani error global (contoh: jika unauthorized, redirect ke login)
    if (error.response && error.response.status === 401) {
      console.error('Unauthorized, please login again.');
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
