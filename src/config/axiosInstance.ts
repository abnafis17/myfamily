import axios from "axios";
import { HOST } from "../constant";

// --- Base axios instance
const axiosInstance = axios.create({
  baseURL: HOST,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 30000, // 30s timeout
  withCredentials: false, // enable later if using cookies
});

// --- Request interceptor (future token-ready)
axiosInstance.interceptors.request.use(
  (config) => {
    // For future auth: uncomment and use token
    // const token = localStorage.getItem('accessToken');
    // if (token && config.headers) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    // Ensure headers exist
    config.headers = config.headers || {};

    // FormData auto Content-Type
    if (config.data instanceof FormData) {
      delete (config.headers as Record<string, any>)["Content-Type"];
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// --- Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("API Error:", error.response.status, error.response.data);
    } else {
      console.error("Network Error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
