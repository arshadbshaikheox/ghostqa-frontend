/**
 * Status type definitions and configurations
 * Used across the application for consistent status handling
 */

/**
 * Test Run Status enum
 */
export enum RunStatus {
  PENDING = 'PENDING',
  RUNNING = 'RUNNING',
  PASSED = 'PASSED',
  FAILED = 'FAILED',
  SKIPPED = 'SKIPPED',
  CANCELLED = 'CANCELLED',
}

/**
 * Test Step Status enum
 */
export enum StepStatus {
  PENDING = 'PENDING',
  RUNNING = 'RUNNING',
  PASSED = 'PASSED',
  FAILED = 'FAILED',
  SKIPPED = 'SKIPPED',
}

/**
 * API Status enum
 */
export enum APIStatus {
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
  LOADING = 'LOADING',
  IDLE = 'IDLE',
}

/**
 * Generic Status enum
 */
export enum Status {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DRAFT = 'DRAFT',
  ARCHIVED = 'ARCHIVED',
}

/**
 * Status color mapping
 * Maps status values to Ant Design color presets
 */
export const STATUS_COLORS: Record<string, string> = {
  // Run Status
  PENDING: 'default',
  RUNNING: 'processing',
  PASSED: 'success',
  FAILED: 'error',
  SKIPPED: 'warning',
  CANCELLED: 'default',

  // API Status
  SUCCESS: 'success',
  ERROR: 'error',
  LOADING: 'processing',
  IDLE: 'default',

  // Generic Status
  ACTIVE: 'success',
  INACTIVE: 'default',
  DRAFT: 'warning',
  ARCHIVED: 'default',
};

/**
 * Status label mapping
 * Maps status values to human-readable labels
 */
export const STATUS_LABELS: Record<string, string> = {
  // Run Status
  PENDING: 'Pending',
  RUNNING: 'Running',
  PASSED: 'Passed',
  FAILED: 'Failed',
  SKIPPED: 'Skipped',
  CANCELLED: 'Cancelled',

  // API Status
  SUCCESS: 'Success',
  ERROR: 'Error',
  LOADING: 'Loading',
  IDLE: 'Idle',

  // Generic Status
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  DRAFT: 'Draft',
  ARCHIVED: 'Archived',
};

/**
 * Visual Diff Status enum
 */
export enum VisualDiffStatus {
  NO_CHANGE = 'NO_CHANGE',
  COSMETIC = 'COSMETIC',
  STRUCTURAL = 'STRUCTURAL',
  CRITICAL = 'CRITICAL',
}

/**
 * Generation Status enum
 */
export enum GenerationStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

/**
 * Bug Status enum
 */
export enum BugStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
}

/**
 * Bug Severity enum
 */
export enum BugSeverity {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
}

/**
 * Run Type enum
 */
export enum RunType {
  UI = 'UI',
  API = 'API',
  VISUAL = 'VISUAL',
  PERFORMANCE = 'PERFORMANCE',
  COMBINED = 'COMBINED',
}

/**
 * Artifact Type enum
 */
export enum ArtifactType {
  FEATURE_FILE = 'FEATURE_FILE',
  API_SPEC = 'API_SPEC',
  POSTMAN = 'POSTMAN',
  TEST_DATA = 'TEST_DATA',
}

/**
 * Union type of all possible status values
 */
export type StatusType = RunStatus | StepStatus | APIStatus | Status | VisualDiffStatus | GenerationStatus | BugStatus | string;
