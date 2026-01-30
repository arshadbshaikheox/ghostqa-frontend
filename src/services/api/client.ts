/**
 * Axios Client Configuration
 * Configured axios instance with base settings
 */

import axios, { type AxiosInstance } from 'axios';
import { env } from '@/config/env';
import type { ApiConfig } from './types';

// API Configuration
const apiConfig: ApiConfig = {
  baseURL: env.apiBaseUrl,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
};

// Create Axios Instance
const apiClient: AxiosInstance = axios.create(apiConfig);

// Export the configured instance
export default apiClient;

// Export a function to get the current base URL (useful for testing)
export const getBaseURL = (): string => apiConfig.baseURL;

// Export a function to update timeout dynamically if needed
export const setTimeout = (timeout: number): void => {
  apiClient.defaults.timeout = timeout;
};

// Export a function to update headers dynamically
export const setHeader = (key: string, value: string): void => {
  apiClient.defaults.headers.common[key] = value;
};

// Export a function to remove headers
export const removeHeader = (key: string): void => {
  delete apiClient.defaults.headers.common[key];
};
