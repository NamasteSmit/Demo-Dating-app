// lib/api.ts
import Axios from "axios";

// Get API base URL from environment or use fallback
// For React Native on physical device/emulator, use machine IP (not localhost)
const getBaseURL = () => {
  // Expo requires EXPO_PUBLIC_ prefix for environment variables to work on physical device
  const envUrl = process.env.EXPO_PUBLIC_API_BASE_URL;
  
  if (envUrl) {
    // Ensure URL ends with /api if not already present
    const url = String(envUrl);
    return url.endsWith("/api") ? url : `${url}/api`;
  } else {
    // Fallback for development
    console.warn("EXPO_PUBLIC_API_BASE_URL not defined, using fallback");
    return "http://localhost:4000/api";
    // return "http://192.168.29.110:4000/api"
  }
};

// Display environment configuration
const baseURL = getBaseURL();
// console.log("=== API Configuration ===");
// console.log("Environment Variables:");
// console.log("EXPO_PUBLIC_API_BASE_URL:", process.env.EXPO_PUBLIC_API_BASE_URL || "Not defined");
// console.log("Base URL:", baseURL);
// console.log("========================");

const api = Axios.create({
  baseURL: baseURL,
  timeout: 45000, // Increased timeout to 45 seconds for slow networks
  headers: {
    Accept: "application/json",
  },
});

// Request interceptor - for auth headers
api.interceptors.request.use((config) => {
  const getToken = (global as any)._getAuthToken as (() => string | null) | undefined;

  if (getToken) {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  console.log(`[API] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
  return config;
}, (error) => {
  console.error("[API] Request interceptor error:", error);
  return Promise.reject(error);
});

export default api;

// Call this once in _layout.tsx
export const initApiAuth = () => {
  (global as any)._getAuthToken = () => (global as any)._currentToken || null;
};