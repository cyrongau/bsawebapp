import axios, { type AxiosInstance, type InternalAxiosRequestConfig, type AxiosError } from 'axios';
import type { ApiError } from '@best-academy/types';

// ============================================
// Best Academy — Shared API Client
// ============================================

let tokenGetter: (() => string | null) | null = null;
let tokenRefresher: (() => Promise<string | null>) | null = null;

/**
 * Configure the token management strategy.
 * Web and Mobile will provide different implementations.
 */
export function configureAuth(options: {
  getToken: () => string | null;
  refreshToken: () => Promise<string | null>;
}) {
  tokenGetter = options.getToken;
  tokenRefresher = options.refreshToken;
}

/**
 * Create the shared Axios instance.
 */
function createApiClient(baseURL: string): AxiosInstance {
  const client = axios.create({
    baseURL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor — inject auth token
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      if (tokenGetter) {
        const token = tokenGetter();
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
      return config;
    },
    (error: AxiosError) => Promise.reject(error),
  );

  // Response interceptor — handle token refresh on 401
  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError<ApiError>) => {
      const originalRequest = error.config;

      if (
        error.response?.status === 401 &&
        tokenRefresher &&
        originalRequest &&
        !(originalRequest as Record<string, unknown>)._retry
      ) {
        (originalRequest as Record<string, unknown>)._retry = true;

        try {
          const newToken = await tokenRefresher();
          if (newToken && originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }
          return client(originalRequest);
        } catch (refreshError) {
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    },
  );

  return client;
}

// Export factory and instance
export { createApiClient };
export type { AxiosInstance };
