// Only export firebase-client for client-side usage
export { default as firebaseClient } from './firebase-client';

// firebase-server should only be used in server-side API routes

// API client with axios
export { default as apiClient } from './api-client';