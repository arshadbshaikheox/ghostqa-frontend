/**
 * Environment Configuration
 * Centralizes all environment variables with type safety
 */

export const env = {
  // API Configuration
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',

  // App Configuration
  appName: import.meta.env.VITE_APP_NAME || 'Ghost QC',
  appEnv: import.meta.env.VITE_APP_ENV || 'development',

  // Feature Flags
  enableDevtools: import.meta.env.VITE_ENABLE_DEVTOOLS === 'true',

  // Polling Intervals (milliseconds)
  runPollInterval: Number(import.meta.env.VITE_RUN_POLL_INTERVAL) || 5000,
  dashboardRefreshInterval: Number(import.meta.env.VITE_DASHBOARD_REFRESH_INTERVAL) || 30000,

  // File Upload Limits
  maxFileSizeMB: Number(import.meta.env.VITE_MAX_FILE_SIZE_MB) || 50,

  // Session Configuration
  sessionTimeoutMinutes: Number(import.meta.env.VITE_SESSION_TIMEOUT_MINUTES) || 60,

  // External Integrations (optional)
  jiraBaseUrl: import.meta.env.VITE_JIRA_BASE_URL || '',
  githubBaseUrl: import.meta.env.VITE_GITHUB_BASE_URL || '',

  // Helper methods
  isDevelopment: () => env.appEnv === 'development',
  isProduction: () => env.appEnv === 'production',
  isStaging: () => env.appEnv === 'staging',
} as const;
