/**
 * Domain Entity Types
 * TypeScript interfaces for all domain entities
 */

import type { ID, Timestamp, Metadata } from './common';
import type {
  RunStatus,
  StepStatus,
  APIStatus,
  VisualDiffStatus,
  GenerationStatus,
  BugStatus,
  BugSeverity,
  RunType,
  ArtifactType,
} from '../constants/status';
import type { UserRole } from '../constants/roles';

// User
export interface User {
  id: ID;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: UserRole;
  avatar?: string;
  isActive: boolean;
  lastLoginAt?: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Project
export interface Project {
  id: ID;
  name: string;
  description?: string;
  baseUrl?: string;
  environment?: string;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
  memberCount?: number;
  // Extended fields for project configuration
  uiFramework?: string;
  testingCredentials?: {
    username?: string;
    password?: string;
  };
  folders?: ProjectFolder[];
  testCaseCount?: number;
  lastRunAt?: Timestamp;
}

// Project Folder
export interface ProjectFolder {
  id: ID;
  name: string;
  parentId?: ID;
  projectId: ID;
  createdAt: Timestamp;
}

// Artifact
export interface Artifact {
  id: ID;
  projectId: ID;
  name: string;
  type: ArtifactType;
  fileName: string;
  fileSize: number;
  fileUrl?: string;
  content?: string;
  metadata: Metadata;
  associatedRunsCount?: number;
}

// Test Case Type
export type TestCaseType = 'positive' | 'negative' | 'edge' | 'boundary' | 'security';

// Generated Test Case
export interface GeneratedTestCase {
  id: ID;
  title: string;
  description: string;
  type: TestCaseType;
  preconditions?: string;
  steps: string[];
  expectedResult: string;
  priority: 'high' | 'medium' | 'low';
  tags?: string[];
}

// Generation Job
export interface GenerationJob {
  id: ID;
  projectId: ID;
  userStory: string;
  status: GenerationStatus;
  generatedFeatures?: string[];
  generatedTestCases?: GeneratedTestCase[];
  generatedTestCaseUrl?: string;
  promptMetadata?: Record<string, any>;
  errorMessage?: string;
  createdAt: Timestamp;
  completedAt?: Timestamp;
}

// Test Run
export interface TestRun {
  id: ID;
  projectId: ID;
  name: string;
  type: RunType;
  status: RunStatus;
  artifactIds: ID[];
  environment: string;
  browser?: string;
  startedAt?: Timestamp;
  completedAt?: Timestamp;
  duration?: number; // milliseconds
  totalScenarios: number;
  passedScenarios: number;
  failedScenarios: number;
  healedScenarios: number;
  skippedScenarios: number;
  createdBy: string;
  createdAt: Timestamp;
}

// Scenario
export interface Scenario {
  id: ID;
  runId: ID;
  name: string;
  featureFile: string;
  status: StepStatus;
  startedAt?: Timestamp;
  completedAt?: Timestamp;
  duration?: number;
  totalSteps: number;
  passedSteps: number;
  failedSteps: number;
  healedSteps: number;
  skippedSteps: number;
}

// Step
export interface Step {
  id: ID;
  scenarioId: ID;
  stepNumber: number;
  stepText: string;
  status: StepStatus;
  startedAt?: Timestamp;
  completedAt?: Timestamp;
  duration?: number;
  tierAttempts: TierAttempt[];
  evidenceUrls: string[];
  errorMessage?: string;
}

// Tier Attempt
export interface TierAttempt {
  tier: 'dom' | 'heuristic' | 'ocr' | 'claude';
  attemptNumber: number;
  success: boolean;
  duration: number;
  errorMessage?: string;
  metadata?: Record<string, any>;
}

// API Test Run
export interface APITestRun {
  id: ID;
  projectId: ID;
  name: string;
  specId: ID;
  status: RunStatus;
  startedAt?: Timestamp;
  completedAt?: Timestamp;
  duration?: number;
  totalEndpoints: number;
  healthyEndpoints: number;
  brokenEndpoints: number;
  healedEndpoints: number;
  createdBy: string;
  createdAt: Timestamp;
}

// API Endpoint Result
export interface APIEndpointResult {
  id: ID;
  runId: ID;
  endpoint: string;
  method: string;
  status: APIStatus;
  responseTime: number;
  statusCode?: number;
  requestPayload?: any;
  responsePayload?: any;
  errorMessage?: string;
  healingReason?: string;
}

// Endpoint History
export interface EndpointHistory {
  endpointId: ID;
  endpoint: string;
  method: string;
  totalTests: number;
  successRate: number;
  averageResponseTime: number;
  stabilityScore: number;
  recentResults: APIEndpointResult[];
}

// Performance Run
export interface PerformanceRun {
  id: ID;
  projectId: ID;
  name: string;
  type: 'api' | 'ui_network';
  status: RunStatus;
  baselineId?: ID;
  startedAt?: Timestamp;
  completedAt?: Timestamp;
  regressionsDetected: number;
  metricsCount: number;
  createdBy: string;
  createdAt: Timestamp;
}

// Performance Metric
export interface PerformanceMetric {
  id: ID;
  runId: ID;
  endpoint?: string;
  metricName: string;
  currentValue: number;
  baselineValue?: number;
  threshold?: number;
  isRegression: boolean;
  regressionReason?: string;
  unit: string;
}

// Visual Run
export interface VisualRun {
  id: ID;
  projectId: ID;
  name: string;
  baselineId?: ID;
  status: RunStatus;
  startedAt?: Timestamp;
  completedAt?: Timestamp;
  totalPages: number;
  noChangeCount: number;
  cosmeticCount: number;
  structuralCount: number;
  criticalCount: number;
  stabilityScore: number;
  createdBy: string;
  createdAt: Timestamp;
}

// Visual Diff
export interface VisualDiff {
  id: ID;
  runId: ID;
  pageName: string;
  pageUrl: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  diffImageUrl?: string;
  classification: VisualDiffStatus;
  diffPercentage: number;
  healingDecision: 'pass' | 'fail';
  healingReason?: string;
  metadata?: Record<string, any>;
}

// Report
export interface Report {
  id: ID;
  projectId: ID;
  name: string;
  type: 'execution_summary' | 'detailed' | 'defect_readiness';
  runIds: ID[];
  generatedAt: Timestamp;
  fileUrl?: string;
  fileSize?: number;
  createdBy: string;
}

// Bug
export interface Bug {
  id: ID;
  projectId: ID;
  title: string;
  summary: string;
  status: BugStatus;
  severity: BugSeverity;
  runId?: ID;
  scenarioId?: ID;
  stepId?: ID;
  evidenceUrls: string[];
  externalTrackerId?: string;
  externalTrackerUrl?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
}

// Analytics Data
export interface AnalyticsData {
  projectId: ID;
  period: 'day' | 'week' | 'month';
  brainHitRate: number;
  healingRate: number;
  claudeUsageTrend: number[];
  stabilityIndex: number;
  executionMetrics?: {
    totalRuns: number;
    successRate: number;
    averageDuration: number;
  };
  apiMetrics?: {
    totalTests: number;
    healthRate: number;
    averageResponseTime: number;
  };
  performanceMetrics?: {
    regressionsDetected: number;
    baselineStability: number;
  };
  visualMetrics?: {
    totalComparisons: number;
    noChangeRate: number;
    criticalDiffsCount: number;
  };
}
