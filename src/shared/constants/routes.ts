/**
 * Route Constants
 * Centralized route path definitions for type-safe navigation
 */

export const ROUTES = {
  // Auth Routes
  LOGIN: '/login',
  LOGOUT: '/logout',
  FORGOT_PASSWORD: '/forgot-password',

  // Global Routes
  PROJECTS: '/projects',
  PROJECT_NEW: '/projects/new',
  PROJECT_SETTINGS: (projectId: string) => `/projects/${projectId}/settings`,

  // Project-Scoped Routes (all require projectId)
  PROJECT_BASE: (projectId: string) => `/p/${projectId}`,

  // Dashboard
  DASHBOARD: (projectId: string) => `/p/${projectId}/dashboard`,

  // Generation
  GENERATION: (projectId: string) => `/p/${projectId}/generation`,
  GENERATION_HISTORY: (projectId: string) => `/p/${projectId}/generation/history`,
  GENERATION_DETAIL: (projectId: string, jobId: string) =>
    `/p/${projectId}/generation/${jobId}`,

  // Artifacts
  ARTIFACTS: (projectId: string) => `/p/${projectId}/artifacts`,
  ARTIFACTS_UPLOAD: (projectId: string) => `/p/${projectId}/artifacts/upload`,
  ARTIFACT_DETAIL: (projectId: string, artifactId: string) =>
    `/p/${projectId}/artifacts/${artifactId}`,

  // Execution
  EXECUTION: (projectId: string) => `/p/${projectId}/execution`,
  RUNS: (projectId: string) => `/p/${projectId}/runs`,
  RUN_DETAIL: (projectId: string, runId: string) => `/p/${projectId}/runs/${runId}`,
  SCENARIO_DETAIL: (projectId: string, runId: string, scenarioId: string) =>
    `/p/${projectId}/runs/${runId}/scenarios/${scenarioId}`,
  STEP_DETAIL: (projectId: string, runId: string, stepId: string) =>
    `/p/${projectId}/runs/${runId}/steps/${stepId}`,

  // API Testing
  API_TESTING: (projectId: string) => `/p/${projectId}/api`,
  API_RUNS: (projectId: string) => `/p/${projectId}/api/runs`,
  API_RUN_DETAIL: (projectId: string, runId: string) => `/p/${projectId}/api/runs/${runId}`,
  API_ENDPOINT_HISTORY: (projectId: string, endpointId: string) =>
    `/p/${projectId}/api/endpoints/${endpointId}`,

  // Performance
  PERFORMANCE: (projectId: string) => `/p/${projectId}/performance`,
  PERFORMANCE_API: (projectId: string) => `/p/${projectId}/performance/api`,
  PERFORMANCE_UI_NETWORK: (projectId: string) => `/p/${projectId}/performance/ui-network`,
  PERFORMANCE_RUN_DETAIL: (projectId: string, runId: string) =>
    `/p/${projectId}/performance/runs/${runId}`,

  // Visual Validation
  VISUAL: (projectId: string) => `/p/${projectId}/visual`,
  VISUAL_RUNS: (projectId: string) => `/p/${projectId}/visual/runs`,
  VISUAL_RUN_DETAIL: (projectId: string, runId: string) =>
    `/p/${projectId}/visual/runs/${runId}`,
  VISUAL_DIFF_DETAIL: (projectId: string, diffId: string) =>
    `/p/${projectId}/visual/diffs/${diffId}`,

  // Reports
  REPORTS: (projectId: string) => `/p/${projectId}/reports`,
  REPORT_DETAIL: (projectId: string, reportId: string) =>
    `/p/${projectId}/reports/${reportId}`,

  // Bugs
  BUGS: (projectId: string) => `/p/${projectId}/bugs`,
  BUG_DETAIL: (projectId: string, bugId: string) => `/p/${projectId}/bugs/${bugId}`,

  // Analytics
  ANALYTICS: (projectId: string) => `/p/${projectId}/analytics`,
  ANALYTICS_EXECUTION: (projectId: string) => `/p/${projectId}/analytics/execution`,
  ANALYTICS_API: (projectId: string) => `/p/${projectId}/analytics/api`,
  ANALYTICS_PERFORMANCE: (projectId: string) => `/p/${projectId}/analytics/performance`,
  ANALYTICS_VISUAL: (projectId: string) => `/p/${projectId}/analytics/visual`,

  // Admin Routes
  ADMIN: '/admin',
  ADMIN_USERS: '/admin/users',
  ADMIN_PROJECTS: '/admin/projects',
  ADMIN_AUDIT: '/admin/audit',
} as const;

// Route patterns for React Router (with :params)
export const ROUTE_PATTERNS = {
  PROJECT_BASE: '/p/:projectId',
  DASHBOARD: '/p/:projectId/dashboard',
  GENERATION_DETAIL: '/p/:projectId/generation/:jobId',
  ARTIFACT_DETAIL: '/p/:projectId/artifacts/:artifactId',
  RUN_DETAIL: '/p/:projectId/runs/:runId',
  SCENARIO_DETAIL: '/p/:projectId/runs/:runId/scenarios/:scenarioId',
  STEP_DETAIL: '/p/:projectId/runs/:runId/steps/:stepId',
  API_RUN_DETAIL: '/p/:projectId/api/runs/:runId',
  API_ENDPOINT_HISTORY: '/p/:projectId/api/endpoints/:endpointId',
  PERFORMANCE_RUN_DETAIL: '/p/:projectId/performance/runs/:runId',
  VISUAL_RUN_DETAIL: '/p/:projectId/visual/runs/:runId',
  VISUAL_DIFF_DETAIL: '/p/:projectId/visual/diffs/:diffId',
  REPORT_DETAIL: '/p/:projectId/reports/:reportId',
  BUG_DETAIL: '/p/:projectId/bugs/:bugId',
} as const;
