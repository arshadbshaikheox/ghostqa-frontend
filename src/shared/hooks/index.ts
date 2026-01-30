/**
 * Shared Custom React Hooks
 *
 * This module exports reusable hooks for common patterns across the application:
 * - useDebounce: Debounce value changes with cleanup
 * - useLocalStorage: Sync React state with localStorage
 * - usePagination: Pagination state management (Ant Design compatible)
 * - usePolling: Real-time updates with pause/resume
 * - usePermissions: Role-based permission checking
 */

export { useDebounce } from './useDebounce';
export { useLocalStorage } from './useLocalStorage';
export { usePagination } from './usePagination';
export type { PaginationConfig, PaginationResult } from './usePagination';
export { usePolling } from './usePolling';
export type { PollingConfig, PollingControls } from './usePolling';
export { usePermissions } from './usePermissions';
export type { PermissionsResult } from './usePermissions';
