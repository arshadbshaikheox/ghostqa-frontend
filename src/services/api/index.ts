// Export the configured axios client
export { default as apiClient } from './client';
export { getBaseURL, setTimeout, setHeader, removeHeader } from './client';

// Export interceptor functions
export {
  setupInterceptors,
  getToken,
  getRefreshToken,
  setTokens,
  clearTokens,
  isTokenExpired,
  clearInterceptorContext,
} from './interceptors';

// Export all endpoint constants
export * from './endpoints';

// Export API types
export type {
  ApiConfig,
  LoginRequest,
  LoginResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  ApiErrorResponse,
  NetworkError,
  CustomRequestConfig,
  TokenStorage,
  InterceptorContext,
  UploadProgressEvent,
  DownloadProgressEvent,
  GenerateFeatureFileRequest,
  GenerateFeatureFileResponse,
  AIStatusResponse,
} from './types';

// Export generator service
export { default as generatorService } from './generator';
export {
  checkAIStatus,
  generateFeatureFile,
  generateTestCases,
  generateManualTestCases,
} from './generator';
