/**
 * React Query Configuration
 * Centralizes QueryClient setup with sensible defaults for caching, refetching, and error handling
 */

import { QueryClient, DefaultOptions } from '@tanstack/react-query';
import { env } from './env';

/**
 * Default query options applied to all queries unless overridden
 */
const defaultQueryOptions: DefaultOptions['queries'] = {
  // Cache Configuration
  staleTime: 5 * 60 * 1000, // 5 minutes - data is considered fresh for this duration
  gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime) - unused data kept in cache

  // Refetch Configuration
  refetchOnWindowFocus: true, // Refetch when window regains focus
  refetchOnReconnect: true, // Refetch when network reconnects
  refetchOnMount: true, // Refetch when component mounts

  // Retry Configuration
  retry: 2, // Retry failed requests twice
  retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff

  // Error Handling
  throwOnError: false, // Don't throw errors, handle them in components
};

/**
 * Default mutation options applied to all mutations unless overridden
 */
const defaultMutationOptions: DefaultOptions['mutations'] = {
  // Retry Configuration
  retry: 1, // Retry failed mutations once
  retryDelay: 1000, // Wait 1 second before retrying

  // Error Handling
  throwOnError: false, // Don't throw errors, handle them in components
};

/**
 * QueryClient instance with default configuration
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: defaultQueryOptions,
    mutations: defaultMutationOptions,
  },
});

/**
 * Polling Configurations for Different Data Types
 * Use these with the refetchInterval option in useQuery
 */
export const pollingConfig = {
  /**
   * For actively running test cases
   * Fast polling to show real-time progress
   */
  activeRuns: {
    refetchInterval: env.runPollInterval, // Default: 5 seconds
    refetchIntervalInBackground: false, // Stop polling when tab is inactive
  },

  /**
   * For dashboard metrics and statistics
   * Moderate polling to keep data reasonably fresh
   */
  dashboard: {
    refetchInterval: env.dashboardRefreshInterval, // Default: 30 seconds
    refetchIntervalInBackground: false,
  },

  /**
   * For live monitoring and real-time updates
   * Very frequent polling for critical data
   */
  realtime: {
    refetchInterval: 2000, // 2 seconds
    refetchIntervalInBackground: false,
  },

  /**
   * For slow-changing data (user lists, configuration)
   * Infrequent polling, rely more on cache
   */
  slowChanging: {
    refetchInterval: 5 * 60 * 1000, // 5 minutes
    refetchIntervalInBackground: false,
  },

  /**
   * Disable polling entirely
   * For static data or manual refresh only
   */
  disabled: {
    refetchInterval: false,
  },
} as const;

/**
 * Query Stale Time Configurations
 * Use these with the staleTime option in useQuery
 */
export const staleTimeConfig = {
  /**
   * Very fresh - 30 seconds
   * For frequently changing data that needs to be up-to-date
   */
  veryFresh: 30 * 1000,

  /**
   * Fresh - 5 minutes (default)
   * For data that changes occasionally
   */
  fresh: 5 * 60 * 1000,

  /**
   * Moderate - 15 minutes
   * For data that doesn't change often
   */
  moderate: 15 * 60 * 1000,

  /**
   * Stale - 1 hour
   * For relatively static data
   */
  stale: 60 * 60 * 1000,

  /**
   * Very stale - Infinity
   * For data that never changes or is manually invalidated
   */
  veryStale: Infinity,
} as const;

/**
 * Cache Time (GC Time) Configurations
 * Use these with the gcTime option in useQuery
 */
export const cacheTimeConfig = {
  /**
   * Short - 5 minutes
   * For temporary data that should be cleaned up quickly
   */
  short: 5 * 60 * 1000,

  /**
   * Medium - 10 minutes (default)
   * For regular cached data
   */
  medium: 10 * 60 * 1000,

  /**
   * Long - 30 minutes
   * For data that's expensive to fetch
   */
  long: 30 * 60 * 1000,

  /**
   * Very long - 1 hour
   * For data that rarely changes and is expensive
   */
  veryLong: 60 * 60 * 1000,

  /**
   * Persistent - Infinity
   * Keep in cache until explicitly invalidated
   */
  persistent: Infinity,
} as const;

/**
 * Query Key Factory Helpers
 * Consistent query key generation for better cache management
 */
export const queryKeys = {
  // Test Cases
  testCases: {
    all: ['testCases'] as const,
    lists: () => [...queryKeys.testCases.all, 'list'] as const,
    list: (filters: Record<string, unknown>) =>
      [...queryKeys.testCases.lists(), filters] as const,
    details: () => [...queryKeys.testCases.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.testCases.details(), id] as const,
  },

  // Test Runs
  testRuns: {
    all: ['testRuns'] as const,
    lists: () => [...queryKeys.testRuns.all, 'list'] as const,
    list: (filters: Record<string, unknown>) =>
      [...queryKeys.testRuns.lists(), filters] as const,
    details: () => [...queryKeys.testRuns.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.testRuns.details(), id] as const,
    active: () => [...queryKeys.testRuns.all, 'active'] as const,
  },

  // Dashboard
  dashboard: {
    all: ['dashboard'] as const,
    metrics: () => [...queryKeys.dashboard.all, 'metrics'] as const,
    stats: () => [...queryKeys.dashboard.all, 'stats'] as const,
  },

  // Users
  users: {
    all: ['users'] as const,
    lists: () => [...queryKeys.users.all, 'list'] as const,
    list: (filters: Record<string, unknown>) => [...queryKeys.users.lists(), filters] as const,
    details: () => [...queryKeys.users.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.users.details(), id] as const,
    current: () => [...queryKeys.users.all, 'current'] as const,
  },

  // Projects
  projects: {
    all: ['projects'] as const,
    lists: () => [...queryKeys.projects.all, 'list'] as const,
    list: (filters: Record<string, unknown>) =>
      [...queryKeys.projects.lists(), filters] as const,
    details: () => [...queryKeys.projects.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.projects.details(), id] as const,
  },
} as const;

/**
 * Error Handler for React Query
 * Centralized error handling for all queries and mutations
 */
export const queryErrorHandler = (error: unknown): void => {
  // Type guard for error objects
  if (error instanceof Error) {
    // Log to console in development
    if (env.isDevelopment()) {
      console.error('React Query Error:', error.message, error);
    }

    // You can add additional error handling here:
    // - Send to error tracking service (e.g., Sentry)
    // - Show global toast notification
    // - Log to analytics
  } else {
    console.error('Unknown React Query Error:', error);
  }
};

/**
 * Helper function to invalidate related queries
 * Useful after mutations to refresh dependent data
 */
export const invalidateQueries = {
  /**
   * Invalidate all test case related queries
   */
  testCases: () => queryClient.invalidateQueries({ queryKey: queryKeys.testCases.all }),

  /**
   * Invalidate all test run related queries
   */
  testRuns: () => queryClient.invalidateQueries({ queryKey: queryKeys.testRuns.all }),

  /**
   * Invalidate dashboard queries
   */
  dashboard: () => queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all }),

  /**
   * Invalidate user queries
   */
  users: () => queryClient.invalidateQueries({ queryKey: queryKeys.users.all }),

  /**
   * Invalidate project queries
   */
  projects: () => queryClient.invalidateQueries({ queryKey: queryKeys.projects.all }),

  /**
   * Invalidate all queries
   */
  all: () => queryClient.invalidateQueries(),
} as const;

/**
 * Helper function to prefetch queries
 * Useful for optimistic UI updates and preloading data
 */
export const prefetchQueries = {
  /**
   * Prefetch test case detail
   */
  testCaseDetail: (id: string | number, fetcher: () => Promise<unknown>) =>
    queryClient.prefetchQuery({
      queryKey: queryKeys.testCases.detail(id),
      queryFn: fetcher,
    }),

  /**
   * Prefetch test run detail
   */
  testRunDetail: (id: string | number, fetcher: () => Promise<unknown>) =>
    queryClient.prefetchQuery({
      queryKey: queryKeys.testRuns.detail(id),
      queryFn: fetcher,
    }),
} as const;

/**
 * Export types for use in components
 */
export type PollingConfigKey = keyof typeof pollingConfig;
export type StaleTimeConfigKey = keyof typeof staleTimeConfig;
export type CacheTimeConfigKey = keyof typeof cacheTimeConfig;
