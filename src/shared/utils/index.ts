/**
 * Utility functions barrel export
 * Centralizes all utility exports for easy importing
 */

// Format utilities
export {
  formatDate,
  formatDateTime,
  formatRelativeTime,
  formatDuration,
  formatFileSize,
  formatNumber,
  formatPercentage,
} from './format';

// Validation utilities
export {
  isEmail,
  isRequired,
  minLength,
  maxLength,
  isUrl,
  isPositiveNumber,
  fileTypeValidator,
  fileSizeValidator,
} from './validation';
export type { ValidationResult } from './validation';

// Storage utilities
export {
  setItem,
  getItem,
  removeItem,
  clear,
  hasItem,
  getAllKeys,
  StorageType,
} from './storage';

// Download utilities
export {
  downloadFile,
  downloadBlob,
  downloadJSON,
  downloadText,
  downloadCSV,
} from './download';

// Security utilities
export {
  maskSensitiveData,
  sanitizeFilename,
  isValidFileType,
  escapeHtml,
  generateRandomString,
  isSafeInput,
} from './security';

// URL utilities
export {
  buildQueryString,
  parseQueryString,
  buildApiUrl,
  addQueryParams,
  removeQueryParams,
  getQueryParam,
} from './url';
