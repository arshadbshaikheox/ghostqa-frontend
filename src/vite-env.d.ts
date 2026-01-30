/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_ENV: string;
  readonly VITE_ENABLE_DEVTOOLS: string;
  readonly VITE_RUN_POLL_INTERVAL: string;
  readonly VITE_DASHBOARD_REFRESH_INTERVAL: string;
  readonly VITE_MAX_FILE_SIZE_MB: string;
  readonly VITE_SESSION_TIMEOUT_MINUTES: string;
  readonly VITE_JIRA_BASE_URL: string;
  readonly VITE_GITHUB_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
