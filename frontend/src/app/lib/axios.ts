import axios from 'axios';

const API_URL = 'https://earnest-fintech-limited.onrender.com';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// used to attach the access token
api.interceptors.request.use(
  (config) => {
    // window is a global object in the browser and undefined in the server
    // so we check if window is defined before accessing localStorage
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// response interceptor to handle unauthorized eror and refresh the token
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // If the error status is 401 and there is no originalRequest._retry flag
    // it means the token has expired and avoiding to retry again and again
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        if (typeof window !== 'undefined') {
          const refreshToken = localStorage.getItem('refreshToken');
          
          if (!refreshToken) {
            // No refresh token, redirect to login via window navigation cause unauthorized access
            localStorage.removeItem('accessToken');
            window.location.href = '/login';
            return Promise.reject(error);
          }

          // Call the refresh endpoint directly
          const response = await axios.post(`${API_URL}/auth/refresh`, {
            refreshToken,
          });

          // saving the new tokens
          const { accessToken, refreshToken: newRefreshToken } = response.data;
          localStorage.setItem('accessToken', accessToken);
          localStorage.setItem('refreshToken', newRefreshToken);

          // retrying the original request with the new access tokens
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // refresh token is expired or invalid, clear local storage and redirect to login
        if (typeof window !== 'undefined') {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
