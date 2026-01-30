/**
 * API Endpoint Constants
 * Centralized API endpoint paths organized by module
 */

// Base API path
const API_V1 = '/api/v1';

// Authentication Endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: `${API_V1}/auth/login`,
  LOGOUT: `${API_V1}/auth/logout`,
  REFRESH: `${API_V1}/auth/refresh`,
  REGISTER: `${API_V1}/auth/register`,
  FORGOT_PASSWORD: `${API_V1}/auth/forgot-password`,
  RESET_PASSWORD: `${API_V1}/auth/reset-password`,
  VERIFY_EMAIL: `${API_V1}/auth/verify-email`,
  ME: `${API_V1}/auth/me`,
} as const;

// User Endpoints
export const USER_ENDPOINTS = {
  LIST: `${API_V1}/users`,
  DETAIL: (userId: string | number) => `${API_V1}/users/${userId}`,
  CREATE: `${API_V1}/users`,
  UPDATE: (userId: string | number) => `${API_V1}/users/${userId}`,
  DELETE: (userId: string | number) => `${API_V1}/users/${userId}`,
  UPDATE_PROFILE: `${API_V1}/users/profile`,
  UPDATE_PASSWORD: `${API_V1}/users/password`,
  UPLOAD_AVATAR: `${API_V1}/users/avatar`,
} as const;

// Project Endpoints
export const PROJECT_ENDPOINTS = {
  LIST: `${API_V1}/projects`,
  DETAIL: (projectId: string | number) => `${API_V1}/projects/${projectId}`,
  CREATE: `${API_V1}/projects`,
  UPDATE: (projectId: string | number) => `${API_V1}/projects/${projectId}`,
  DELETE: (projectId: string | number) => `${API_V1}/projects/${projectId}`,
  MEMBERS: (projectId: string | number) => `${API_V1}/projects/${projectId}/members`,
  ADD_MEMBER: (projectId: string | number) => `${API_V1}/projects/${projectId}/members`,
  REMOVE_MEMBER: (projectId: string | number, userId: string | number) =>
    `${API_V1}/projects/${projectId}/members/${userId}`,
  STATISTICS: (projectId: string | number) => `${API_V1}/projects/${projectId}/statistics`,
} as const;

// Artifact Endpoints
export const ARTIFACT_ENDPOINTS = {
  LIST: (projectId: string | number) => `${API_V1}/projects/${projectId}/artifacts`,
  DETAIL: (projectId: string | number, artifactId: string | number) =>
    `${API_V1}/projects/${projectId}/artifacts/${artifactId}`,
  CREATE: (projectId: string | number) => `${API_V1}/projects/${projectId}/artifacts`,
  UPDATE: (projectId: string | number, artifactId: string | number) =>
    `${API_V1}/projects/${projectId}/artifacts/${artifactId}`,
  DELETE: (projectId: string | number, artifactId: string | number) =>
    `${API_V1}/projects/${projectId}/artifacts/${artifactId}`,
  UPLOAD: (projectId: string | number) => `${API_V1}/projects/${projectId}/artifacts/upload`,
  DOWNLOAD: (projectId: string | number, artifactId: string | number) =>
    `${API_V1}/projects/${projectId}/artifacts/${artifactId}/download`,
} as const;

// Generation Endpoints
export const GENERATION_ENDPOINTS = {
  LIST: (projectId: string | number) => `${API_V1}/projects/${projectId}/generations`,
  DETAIL: (projectId: string | number, jobId: string | number) =>
    `${API_V1}/projects/${projectId}/generations/${jobId}`,
  CREATE: (projectId: string | number) => `${API_V1}/projects/${projectId}/generations`,
  CANCEL: (projectId: string | number, jobId: string | number) =>
    `${API_V1}/projects/${projectId}/generations/${jobId}/cancel`,
  STATUS: (projectId: string | number, jobId: string | number) =>
    `${API_V1}/projects/${projectId}/generations/${jobId}/status`,
} as const;

// Test Run Endpoints
export const RUN_ENDPOINTS = {
  LIST: (projectId: string | number) => `${API_V1}/projects/${projectId}/runs`,
  DETAIL: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/runs/${runId}`,
  CREATE: (projectId: string | number) => `${API_V1}/projects/${projectId}/runs`,
  CANCEL: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/runs/${runId}/cancel`,
  RETRY: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/runs/${runId}/retry`,
  DELETE: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/runs/${runId}`,
  SCENARIOS: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/runs/${runId}/scenarios`,
  LOGS: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/runs/${runId}/logs`,
} as const;

// Scenario Endpoints
export const SCENARIO_ENDPOINTS = {
  DETAIL: (projectId: string | number, runId: string | number, scenarioId: string | number) =>
    `${API_V1}/projects/${projectId}/runs/${runId}/scenarios/${scenarioId}`,
  STEPS: (projectId: string | number, runId: string | number, scenarioId: string | number) =>
    `${API_V1}/projects/${projectId}/runs/${runId}/scenarios/${scenarioId}/steps`,
} as const;

// Step Endpoints
export const STEP_ENDPOINTS = {
  DETAIL: (
    projectId: string | number,
    runId: string | number,
    scenarioId: string | number,
    stepId: string | number
  ) => `${API_V1}/projects/${projectId}/runs/${runId}/scenarios/${scenarioId}/steps/${stepId}`,
  EVIDENCE: (
    projectId: string | number,
    runId: string | number,
    scenarioId: string | number,
    stepId: string | number
  ) =>
    `${API_V1}/projects/${projectId}/runs/${runId}/scenarios/${scenarioId}/steps/${stepId}/evidence`,
} as const;

// API Test Run Endpoints
export const API_TEST_ENDPOINTS = {
  LIST: (projectId: string | number) => `${API_V1}/projects/${projectId}/api-tests`,
  DETAIL: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/api-tests/${runId}`,
  CREATE: (projectId: string | number) => `${API_V1}/projects/${projectId}/api-tests`,
  CANCEL: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/api-tests/${runId}/cancel`,
  ENDPOINTS: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/api-tests/${runId}/endpoints`,
  HISTORY: (projectId: string | number, endpoint: string) =>
    `${API_V1}/projects/${projectId}/api-tests/history/${encodeURIComponent(endpoint)}`,
} as const;

// Performance Test Endpoints
export const PERFORMANCE_ENDPOINTS = {
  LIST: (projectId: string | number) => `${API_V1}/projects/${projectId}/performance`,
  DETAIL: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/performance/${runId}`,
  CREATE: (projectId: string | number) => `${API_V1}/projects/${projectId}/performance`,
  CANCEL: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/performance/${runId}/cancel`,
  METRICS: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/performance/${runId}/metrics`,
  COMPARE: (projectId: string | number) => `${API_V1}/projects/${projectId}/performance/compare`,
  BASELINES: (projectId: string | number) => `${API_V1}/projects/${projectId}/performance/baselines`,
} as const;

// Visual Test Endpoints
export const VISUAL_ENDPOINTS = {
  LIST: (projectId: string | number) => `${API_V1}/projects/${projectId}/visual`,
  DETAIL: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/visual/${runId}`,
  CREATE: (projectId: string | number) => `${API_V1}/projects/${projectId}/visual`,
  CANCEL: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/visual/${runId}/cancel`,
  DIFFS: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/visual/${runId}/diffs`,
  APPROVE: (projectId: string | number, runId: string | number, diffId: string | number) =>
    `${API_V1}/projects/${projectId}/visual/${runId}/diffs/${diffId}/approve`,
  REJECT: (projectId: string | number, runId: string | number, diffId: string | number) =>
    `${API_V1}/projects/${projectId}/visual/${runId}/diffs/${diffId}/reject`,
  SET_BASELINE: (projectId: string | number, runId: string | number) =>
    `${API_V1}/projects/${projectId}/visual/${runId}/set-baseline`,
} as const;

// Report Endpoints
export const REPORT_ENDPOINTS = {
  LIST: (projectId: string | number) => `${API_V1}/projects/${projectId}/reports`,
  DETAIL: (projectId: string | number, reportId: string | number) =>
    `${API_V1}/projects/${projectId}/reports/${reportId}`,
  CREATE: (projectId: string | number) => `${API_V1}/projects/${projectId}/reports`,
  DELETE: (projectId: string | number, reportId: string | number) =>
    `${API_V1}/projects/${projectId}/reports/${reportId}`,
  DOWNLOAD: (projectId: string | number, reportId: string | number) =>
    `${API_V1}/projects/${projectId}/reports/${reportId}/download`,
  EXPORT_PDF: (projectId: string | number, reportId: string | number) =>
    `${API_V1}/projects/${projectId}/reports/${reportId}/export/pdf`,
  EXPORT_EXCEL: (projectId: string | number, reportId: string | number) =>
    `${API_V1}/projects/${projectId}/reports/${reportId}/export/excel`,
} as const;

// Bug Endpoints
export const BUG_ENDPOINTS = {
  LIST: (projectId: string | number) => `${API_V1}/projects/${projectId}/bugs`,
  DETAIL: (projectId: string | number, bugId: string | number) =>
    `${API_V1}/projects/${projectId}/bugs/${bugId}`,
  CREATE: (projectId: string | number) => `${API_V1}/projects/${projectId}/bugs`,
  UPDATE: (projectId: string | number, bugId: string | number) =>
    `${API_V1}/projects/${projectId}/bugs/${bugId}`,
  DELETE: (projectId: string | number, bugId: string | number) =>
    `${API_V1}/projects/${projectId}/bugs/${bugId}`,
  EXPORT_JIRA: (projectId: string | number, bugId: string | number) =>
    `${API_V1}/projects/${projectId}/bugs/${bugId}/export/jira`,
  EXPORT_GITHUB: (projectId: string | number, bugId: string | number) =>
    `${API_V1}/projects/${projectId}/bugs/${bugId}/export/github`,
  ATTACH_EVIDENCE: (projectId: string | number, bugId: string | number) =>
    `${API_V1}/projects/${projectId}/bugs/${bugId}/evidence`,
} as const;

// Analytics Endpoints
export const ANALYTICS_ENDPOINTS = {
  DASHBOARD: (projectId: string | number) => `${API_V1}/projects/${projectId}/analytics/dashboard`,
  BRAIN_METRICS: (projectId: string | number) =>
    `${API_V1}/projects/${projectId}/analytics/brain-metrics`,
  HEALING_METRICS: (projectId: string | number) =>
    `${API_V1}/projects/${projectId}/analytics/healing-metrics`,
  CLAUDE_USAGE: (projectId: string | number) =>
    `${API_V1}/projects/${projectId}/analytics/claude-usage`,
  STABILITY_TREND: (projectId: string | number) =>
    `${API_V1}/projects/${projectId}/analytics/stability-trend`,
  EXECUTION_TRENDS: (projectId: string | number) =>
    `${API_V1}/projects/${projectId}/analytics/execution-trends`,
  API_HEALTH: (projectId: string | number) => `${API_V1}/projects/${projectId}/analytics/api-health`,
} as const;

// Dashboard Endpoints
export const DASHBOARD_ENDPOINTS = {
  OVERVIEW: `${API_V1}/dashboard/overview`,
  RECENT_ACTIVITY: `${API_V1}/dashboard/recent-activity`,
  PROJECT_SUMMARY: `${API_V1}/dashboard/project-summary`,
  SYSTEM_HEALTH: `${API_V1}/dashboard/system-health`,
} as const;

// Notification Endpoints
export const NOTIFICATION_ENDPOINTS = {
  LIST: `${API_V1}/notifications`,
  UNREAD_COUNT: `${API_V1}/notifications/unread-count`,
  MARK_READ: (notificationId: string | number) => `${API_V1}/notifications/${notificationId}/read`,
  MARK_ALL_READ: `${API_V1}/notifications/read-all`,
  DELETE: (notificationId: string | number) => `${API_V1}/notifications/${notificationId}`,
  SETTINGS: `${API_V1}/notifications/settings`,
} as const;

// Settings Endpoints
export const SETTINGS_ENDPOINTS = {
  GENERAL: `${API_V1}/settings/general`,
  INTEGRATIONS: `${API_V1}/settings/integrations`,
  JIRA: `${API_V1}/settings/integrations/jira`,
  GITHUB: `${API_V1}/settings/integrations/github`,
  SLACK: `${API_V1}/settings/integrations/slack`,
  EMAIL: `${API_V1}/settings/email`,
  SECURITY: `${API_V1}/settings/security`,
} as const;
// Generator Endpoints
export const GENERATOR_ENDPOINTS = {
  FEATURE_FILE: `${API_V1}/generator/feature-file`,
  TESTCASES: `${API_V1}/generator/testcases`,
  MANUAL_TESTCASES: `${API_V1}/generator/manual-testcases`,
  AI_STATUS: `${API_V1}/generator/ai-status`,
} as const;