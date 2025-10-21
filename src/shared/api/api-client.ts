import axios from 'axios';
import firebaseClient from './firebase-client';

// Axios instance with base configuration
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Use an interceptor to add the token to each request
apiClient.interceptors.request.use(
  async (config) => {
    // Get the token from the current Firebase user
    const user = firebaseClient.auth.currentUser;
    if (user) {
      const token = await user.getIdToken();
      // Attach the token as a Bearer token in the Authorization header
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }
);

export default apiClient;
