/**
 * Common TypeScript Types
 * Shared types used across the application
 */

// Pagination
export interface PaginationParams {
  page: number;
  pageSize: number;
  total?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// API Response Wrappers
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  timestamp?: string;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}

// Filters
export interface DateRangeFilter {
  startDate?: string;
  endDate?: string;
}

export interface FilterParams {
  search?: string;
  status?: string[];
  dateRange?: DateRangeFilter;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// ID Types
export type ID = string | number;

// Timestamp
export type Timestamp = string; // ISO 8601 format

// File Upload
export interface FileUpload {
  file: File;
  name: string;
  size: number;
  type: string;
}

export interface UploadProgress {
  percent: number;
  status: 'uploading' | 'done' | 'error';
}

// Metadata
export interface Metadata {
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy?: string;
  updatedBy?: string;
}

// Selection
export interface SelectOption<T = any> {
  label: string;
  value: T;
  disabled?: boolean;
}

// Table Column Sorting
export interface SortConfig {
  field: string;
  order: 'ascend' | 'descend' | null;
}

// Breadcrumb
export interface BreadcrumbItem {
  title: string;
  path?: string;
}
