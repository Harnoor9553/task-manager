import axios from 'axios';

// Single Axios instance used across the entire app - baseURL comes from Vite env vars
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach the JWT (if present) to every outgoing request.
// Reading from localStorage on every request (rather than once at app load) ensures
// we always send the latest token, even right after login/logout.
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

// Response interceptor: globally handle expired/invalid tokens.
// If the backend returns 401, the token is no longer valid - clear it and
// force a redirect to login rather than leaving the user in a broken state.
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      // Avoid an infinite redirect loop if the 401 came from the login page itself
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;