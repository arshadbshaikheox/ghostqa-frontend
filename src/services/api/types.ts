/**
 * API-specific types
 * Request/Response types and API configuration
 */

import type { AxiosRequestConfig } from 'axios';

// API Configuration
export interface ApiConfig {
  baseURL: string;
  timeout: number;
  headers?: Record<string, string>;
}

// Authentication
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
  };
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  token: string;
  refreshToken: string;
  expiresIn: number;
}

// Error Response
export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
    statusCode?: number;
  };
  timestamp: string;
  path?: string;
}

// Network Error
export interface NetworkError {
  message: string;
  code?: string;
  isNetworkError: boolean;
  originalError?: any;
}

// Request Config Extensions
export interface CustomRequestConfig extends AxiosRequestConfig {
  skipAuth?: boolean;
  skipErrorHandler?: boolean;
  retryCount?: number;
}

// Token Storage
export interface TokenStorage {
  token: string;
  refreshToken: string;
  expiresAt: number;
}

// Interceptor Context
export interface InterceptorContext {
  isRefreshing: boolean;
  failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: any) => void;
  }>;
}

// Upload Progress
export interface UploadProgressEvent {
  loaded: number;
  total: number;
  percentage: number;
}

// Download Progress
export interface DownloadProgressEvent {
  loaded: number;
  total: number;
  percentage: number;
}
// Generator API Types
export interface GenerateFeatureFileRequest {
  user_story: string;
  save_to_file?: boolean;
}

export interface GenerateFeatureFileResponse {
  request_id: string;
  feature_file: string;
  scenarios_count: number;
  file_path: string;
  ai_engine: {
    primary_engine: {
      status: 'available' | 'unavailable' | 'degraded' | 'unknown';
      engine: string;
    };
    fallback_engine: {
      status: 'available' | 'unavailable' | 'degraded' | 'unknown';
      engine: string;
    };
  };
}

export interface AIStatusResponse {
  primary_engine: {
    name: string;
    available: boolean;
  };
  fallback_engine: {
    name: string;
    available: boolean;
  };
}