/// <reference types="vite/client" />
import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

// 1. Definimos la URL base
const BASE_URL = import.meta.env.VITE_API_URL || "/api";

// 2. Creamos la instancia
const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true 
});

// 3. Interceptor con tipos definidos (Adiós líneas rojas)
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    console.error("Error API:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;