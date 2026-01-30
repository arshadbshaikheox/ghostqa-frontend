/**
 * Request/Response Interceptors
 * Handles authentication, token refresh, and error handling
 */

import type {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import apiClient from './client';
import { AUTH_ENDPOINTS } from './endpoints';
import type {
  ApiErrorResponse,
  CustomRequestConfig,
  InterceptorContext,
  RefreshTokenResponse,
  TokenStorage,
} from './types';

// Token Storage Keys
const TOKEN_KEY = 'ghost_qa_token';
const REFRESH_TOKEN_KEY = 'ghost_qa_refresh_token';
const TOKEN_EXPIRY_KEY = 'ghost_qa_token_expiry';

// Interceptor Context
const context: InterceptorContext = {
  isRefreshing: false,
  failedQueue: [],
};

// Token Management Functions
export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

export const getRefreshToken = (): string | null => {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
};

export const setTokens = (tokenData: TokenStorage): void => {
  localStorage.setItem(TOKEN_KEY, tokenData.token);
  localStorage.setItem(REFRESH_TOKEN_KEY, tokenData.refreshToken);
  localStorage.setItem(TOKEN_EXPIRY_KEY, tokenData.expiresAt.toString());
};

export const clearTokens = (): void => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(TOKEN_EXPIRY_KEY);
};

export const isTokenExpired = (): boolean => {
  const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);
  if (!expiry) return true;
  return Date.now() >= parseInt(expiry, 10);
};

// Process Queued Requests
const processQueue = (error: any, token: string | null = null): void => {
  context.failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });

  context.failedQueue = [];
};

// Refresh Token Function
const refreshAccessToken = async (): Promise<string> => {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    throw new Error('No refresh token available');
  }

  try {
    const response = await apiClient.post<RefreshTokenResponse>(
      AUTH_ENDPOINTS.REFRESH,
      { refreshToken },
      { skipAuth: true } as CustomRequestConfig
    );

    const { token, refreshToken: newRefreshToken, expiresIn } = response.data;

    // Calculate expiry time (current time + expiresIn seconds)
    const expiresAt = Date.now() + expiresIn * 1000;

    setTokens({
      token,
      refreshToken: newRefreshToken,
      expiresAt,
    });

    return token;
  } catch (error) {
    clearTokens();
    // Redirect to login page
    window.location.href = '/login';
    throw error;
  }
};

// Request Interceptor
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    const customConfig = config as CustomRequestConfig;

    // Skip auth injection if specified
    if (customConfig.skipAuth) {
      return config;
    }

    // Get token from localStorage
    const token = getToken();

    // Inject token if available
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    // Return successful responses as-is
    return response;
  },
  async (error: AxiosError<ApiErrorResponse>) => {
    const originalRequest = error.config as CustomRequestConfig;

    // Network Error Handling
    if (!error.response) {
      const networkError = {
        message: 'Network error. Please check your internet connection.',
        code: 'NETWORK_ERROR',
        isNetworkError: true,
        originalError: error,
      };
      return Promise.reject(networkError);
    }

    // Skip error handling if specified
    if (originalRequest?.skipErrorHandler) {
      return Promise.reject(error);
    }

    const { status } = error.response;

    // Handle 401 Unauthorized - Token Refresh Logic
    if (status === 401 && !originalRequest?.skipAuth) {
      // Prevent infinite loops
      if (originalRequest.url?.includes(AUTH_ENDPOINTS.REFRESH)) {
        clearTokens();
        window.location.href = '/login';
        return Promise.reject(error);
      }

      // If already refreshing, queue the request
      if (context.isRefreshing) {
        return new Promise((resolve, reject) => {
          context.failedQueue.push({
            resolve: (token: string) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              resolve(apiClient(originalRequest));
            },
            reject: (err: any) => {
              reject(err);
            },
          });
        });
      }

      // Set refreshing flag
      context.isRefreshing = true;

      try {
        const newToken = await refreshAccessToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        processQueue(null, newToken);
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        clearTokens();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        context.isRefreshing = false;
      }
    }

    // Handle 403 Forbidden
    if (status === 403) {
      console.error('Access forbidden:', error.response.data);
      // Optionally redirect to access denied page
    }

    // Handle 404 Not Found
    if (status === 404) {
      console.error('Resource not found:', error.response.data);
    }

    // Handle 500 Internal Server Error
    if (status >= 500) {
      console.error('Server error:', error.response.data);
      // Optionally show a global error notification
    }

    // Format error response
    const formattedError: ApiErrorResponse = {
      success: false,
      error: {
        code: error.response.data?.error?.code || 'UNKNOWN_ERROR',
        message:
          error.response.data?.error?.message ||
          'An unexpected error occurred',
        details: error.response.data?.error?.details,
        statusCode: status,
      },
      timestamp: error.response.data?.timestamp || new Date().toISOString(),
      path: originalRequest?.url,
    };

    return Promise.reject(formattedError);
  }
);

// Export interceptor setup function (useful for testing)
export const setupInterceptors = (): void => {
  // Interceptors are already set up above
  // This function is for explicit setup if needed
};

// Export function to clear interceptor context
export const clearInterceptorContext = (): void => {
  context.isRefreshing = false;
  context.failedQueue = [];
};
