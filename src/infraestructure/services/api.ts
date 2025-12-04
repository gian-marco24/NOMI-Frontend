import axios from "axios";
import { backendApi } from "../config/envConfig";
import { helper } from "../helper";

export const api = axios.create({
  baseURL: `${backendApi}`, // Cambia según tu backend
});

// Interceptor para adjuntar el token solo si el usuario está autenticado
api.interceptors.request.use(async (config) => {
  const user = helper.auth.getCurrentUser()
  if (user) {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Interceptor para manejar errores globales
api.interceptors.response.use(
  (response) => response, // Retorna la respuesta normal
  (error) => {
      if (error.response?.status === 401) {
          console.error("Unauthorized, logging out...");
          helper.auth.logout()
      }
      return Promise.reject(error);
  }
);