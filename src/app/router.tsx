/**
 * Application Router Configuration
 * React Router v6 with createBrowserRouter and RouterProvider pattern
 * Includes all routes with proper guards and code splitting
 */

import React, { Suspense } from 'react';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { AuthGuard, ProjectGuard, RoleGuard } from '@/guards';
import { UserRole } from '@/shared/constants/roles';
import { ScrollToTop } from '@/shared/components/ScrollToTop';

// ============================================================================
// Layouts
// ============================================================================

const AppLayout = React.lazy(() => import('@/layouts/AppLayout'));
const AuthLayout = React.lazy(() => import('@/layouts/AuthLayout'));

// ============================================================================
// Auth Pages (Public Routes)
// ============================================================================

const LoginPage = React.lazy(() => import('@/features/auth/pages/LoginPage'));
const LogoutPage = React.lazy(() => import('@/features/auth/pages/LogoutPage'));
const ForgotPasswordPage = React.lazy(() => import('@/features/auth/pages/ForgotPasswordPage'));

// ============================================================================
// Projects Pages
// ============================================================================

const ProjectsPage = React.lazy(() => import('@/features/projects/pages/ProjectsPage'));
const CreateProjectPage = React.lazy(() => import('@/features/projects/pages/CreateProjectPage'));
const ProjectSettingsPage = React.lazy(() => import('@/features/projects/pages/ProjectSettingsPage'));
const ProjectOverviewPage = React.lazy(() => import('@/features/projects/pages/ProjectOverviewPage'));

// ============================================================================
// Dashboard Pages
// ============================================================================

const DashboardPage = React.lazy(() => import('@/features/dashboard/pages/DashboardPage'));

// ============================================================================
// Generation Pages
// ============================================================================

const GenerationPage = React.lazy(() => import('@/features/generation/pages/GenerationPage'));
const GenerationHistoryPage = React.lazy(() => import('@/features/generation/pages/GenerationHistoryPage'));
const GenerationDetailPage = React.lazy(() => import('@/features/generation/pages/GenerationDetailPage'));
const GenerationEditPage = React.lazy(() => import('@/features/generation/pages/GenerationEditPage'));

// ============================================================================
// Execution Pages
// ============================================================================

const ExecutionPage = React.lazy(() => import('@/features/execution/pages/ExecutionPage'));
const RunsPage = React.lazy(() => import('@/features/execution/pages/RunsPage'));
const RunDetailPage = React.lazy(() => import('@/features/execution/pages/RunDetailPage'));
const ScenarioDetailPage = React.lazy(() => import('@/features/execution/pages/ScenarioDetailPage'));
const StepDetailPage = React.lazy(() => import('@/features/execution/pages/StepDetailPage'));

// ============================================================================
// API Testing Pages
// ============================================================================

const APITestingPage = React.lazy(() => import('@/features/api-testing/pages/APITestingPage'));
const APICreatePage = React.lazy(() => import('@/features/api-testing/pages/APICreatePage'));
const APIRunsPage = React.lazy(() => import('@/features/api-testing/pages/APIRunsPage'));
const APIRunDetailPage = React.lazy(() => import('@/features/api-testing/pages/APIRunDetailPage'));
const EndpointHistoryPage = React.lazy(() => import('@/features/api-testing/pages/EndpointHistoryPage'));

// ============================================================================
// Performance Pages
// ============================================================================

const PerformancePage = React.lazy(() => import('@/features/performance/pages/PerformancePage'));
const PerformanceCreatePage = React.lazy(() => import('@/features/performance/pages/PerformanceCreatePage'));
const PerformanceRunsPage = React.lazy(() => import('@/features/performance/pages/PerformanceRunsPage'));
const APIPerformancePage = React.lazy(() => import('@/features/performance/pages/APIPerformancePage'));
const UINetworkPage = React.lazy(() => import('@/features/performance/pages/UINetworkPage'));
const PerformanceRunDetailPage = React.lazy(() => import('@/features/performance/pages/PerformanceRunDetailPage'));

// ============================================================================
// Visual Testing Pages
// ============================================================================

const VisualPage = React.lazy(() => import('@/features/visual/pages/VisualPage'));
const VisualCreatePage = React.lazy(() => import('@/features/visual/pages/VisualCreatePage'));
const VisualRunsPage = React.lazy(() => import('@/features/visual/pages/VisualRunsPage'));
const VisualRunDetailPage = React.lazy(() => import('@/features/visual/pages/VisualRunDetailPage'));
const DiffDetailPage = React.lazy(() => import('@/features/visual/pages/DiffDetailPage'));

// ============================================================================
// Reports Pages
// ============================================================================

const ReportsPage = React.lazy(() => import('@/features/reports/pages/ReportsPage'));
const ReportDetailPage = React.lazy(() => import('@/features/reports/pages/ReportDetailPage'));

// ============================================================================
// Bugs Pages
// ============================================================================

const BugsPage = React.lazy(() => import('@/features/bugs/pages/BugsPage'));
const BugDetailPage = React.lazy(() => import('@/features/bugs/pages/BugDetailPage'));

// ============================================================================
// Analytics Pages
// ============================================================================

const AnalyticsPage = React.lazy(() => import('@/features/analytics/pages/AnalyticsPage'));
const ExecutionAnalyticsPage = React.lazy(() => import('@/features/analytics/pages/ExecutionAnalyticsPage'));
const APIAnalyticsPage = React.lazy(() => import('@/features/analytics/pages/APIAnalyticsPage'));
const PerformanceAnalyticsPage = React.lazy(() => import('@/features/analytics/pages/PerformanceAnalyticsPage'));
const VisualAnalyticsPage = React.lazy(() => import('@/features/analytics/pages/VisualAnalyticsPage'));

// ============================================================================
// Admin Pages
// ============================================================================

const AdminDashboardPage = React.lazy(() => import('@/features/admin/pages/AdminDashboardPage'));
const UsersPage = React.lazy(() => import('@/features/admin/pages/UsersPage'));
const AdminProjectsPage = React.lazy(() => import('@/features/admin/pages/ProjectsPage'));
const AuditPage = React.lazy(() => import('@/features/admin/pages/AuditPage'));

// ============================================================================
// Error Pages
// ============================================================================

const NotFoundPage = React.lazy(() => import('@/app/pages/NotFoundPage'));

// ============================================================================
// Loading Fallback Component
// ============================================================================

const LoadingFallback: React.FC = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
);

// ============================================================================
// Wrapper Components for Guards
// ============================================================================

/**
 * Auth Layout Wrapper with Suspense
 */
const AuthLayoutWrapper: React.FC = () => (
  <Suspense fallback={<LoadingFallback />}>
    <AuthLayout>
      <Outlet />
    </AuthLayout>
  </Suspense>
);

/**
 * Protected Layout Wrapper with AuthGuard and Suspense
 */
const ProtectedLayoutWrapper: React.FC = () => (
  <AuthGuard>
    <ScrollToTop />
    <Suspense fallback={<LoadingFallback />}>
      <AppLayout>
        <Outlet />
      </AppLayout>
    </Suspense>
  </AuthGuard>
);

/**
 * Project Layout Wrapper with ProjectGuard
 */
const ProjectLayoutWrapper: React.FC = () => (
  <AuthGuard>
    <ScrollToTop />
    <ProjectGuard>
      <Suspense fallback={<LoadingFallback />}>
        <AppLayout>
          <Outlet />
        </AppLayout>
      </Suspense>
    </ProjectGuard>
  </AuthGuard>
);

/**
 * Admin Layout Wrapper with RoleGuard for ADMIN only
 */
const AdminLayoutWrapper: React.FC = () => (
  <AuthGuard>
    <ScrollToTop />
    <RoleGuard allowedRoles={[UserRole.ADMIN]}>
      <Suspense fallback={<LoadingFallback />}>
        <AppLayout>
          <Outlet />
        </AppLayout>
      </Suspense>
    </RoleGuard>
  </AuthGuard>
);

// ============================================================================
// Router Configuration
// ============================================================================

export const router = createBrowserRouter([
  // ============================================================================
  // Public Routes (Authentication)
  // ============================================================================
  {
    element: <AuthLayoutWrapper />,
    children: [
      {
        path: '/login',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <LoginPage />
          </Suspense>
        ),
      },
      {
        path: '/logout',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <LogoutPage />
          </Suspense>
        ),
      },
      {
        path: '/forgot-password',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <ForgotPasswordPage />
          </Suspense>
        ),
      },
    ],
  },

  // ============================================================================
  // Protected Routes (Requires Authentication)
  // ============================================================================
  {
    element: <ProtectedLayoutWrapper />,
    children: [
      // Root redirect to dashboard (demo project in dev mode) or projects
      {
        path: '/',
        element: <Navigate to="/p/demo-project-1" replace />,
      },

      // Platform Dashboard (overall metrics across all projects)
      {
        path: '/dashboard',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <DashboardPage />
          </Suspense>
        ),
      },

      // Projects (no ProjectGuard, accessible to all authenticated users)
      {
        path: '/projects',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <ProjectsPage />
          </Suspense>
        ),
      },
      {
        path: '/projects/new',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <CreateProjectPage />
          </Suspense>
        ),
      },
    ],
  },

  // ============================================================================
  // Project Routes (Requires Project Context)
  // ============================================================================
  {
    path: '/p/:projectId',
    element: <ProjectLayoutWrapper />,
    children: [
      // Project Dashboard (project-specific overview)
      {
        index: true,
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <ProjectOverviewPage />
          </Suspense>
        ),
      },

      // Project Settings
      {
        path: 'settings',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <ProjectSettingsPage />
          </Suspense>
        ),
      },

      // ========================================================================
      // Generation Routes
      // ========================================================================
      {
        path: 'generation',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <GenerationPage />
              </Suspense>
            ),
          },
          {
            path: 'history',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <GenerationHistoryPage />
              </Suspense>
            ),
          },
          {
            path: ':generationId',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <GenerationDetailPage />
              </Suspense>
            ),
          },
          {
            path: ':generationId/edit',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <GenerationEditPage />
              </Suspense>
            ),
          },
        ],
      },

      // ========================================================================
      // Execution Routes
      // ========================================================================
      {
        path: 'execution',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <ExecutionPage />
              </Suspense>
            ),
          },
          {
            path: 'runs',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <RunsPage />
              </Suspense>
            ),
          },
          {
            path: 'runs/:runId',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <RunDetailPage />
              </Suspense>
            ),
          },
          {
            path: 'runs/:runId/scenarios/:scenarioId',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <ScenarioDetailPage />
              </Suspense>
            ),
          },
          {
            path: 'runs/:runId/scenarios/:scenarioId/steps/:stepId',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <StepDetailPage />
              </Suspense>
            ),
          },
        ],
      },

      // ========================================================================
      // API Testing Routes
      // ========================================================================
      {
        path: 'api-testing',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <APITestingPage />
              </Suspense>
            ),
          },
          {
            path: 'create',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <APICreatePage />
              </Suspense>
            ),
          },
          {
            path: 'runs',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <APIRunsPage />
              </Suspense>
            ),
          },
          {
            path: 'runs/:runId',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <APIRunDetailPage />
              </Suspense>
            ),
          },
          {
            path: 'endpoints/:endpointId/history',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <EndpointHistoryPage />
              </Suspense>
            ),
          },
        ],
      },

      // ========================================================================
      // Performance Routes
      // ========================================================================
      {
        path: 'performance',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <PerformancePage />
              </Suspense>
            ),
          },
          {
            path: 'create',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <PerformanceCreatePage />
              </Suspense>
            ),
          },
          {
            path: 'runs',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <PerformanceRunsPage />
              </Suspense>
            ),
          },
          {
            path: 'api',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <APIPerformancePage />
              </Suspense>
            ),
          },
          {
            path: 'ui-network',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <UINetworkPage />
              </Suspense>
            ),
          },
          {
            path: 'runs/:runId',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <PerformanceRunDetailPage />
              </Suspense>
            ),
          },
        ],
      },

      // ========================================================================
      // Visual Testing Routes
      // ========================================================================
      {
        path: 'visual',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <VisualPage />
              </Suspense>
            ),
          },
          {
            path: 'create',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <VisualCreatePage />
              </Suspense>
            ),
          },
          {
            path: 'runs',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <VisualRunsPage />
              </Suspense>
            ),
          },
          {
            path: 'runs/:runId',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <VisualRunDetailPage />
              </Suspense>
            ),
          },
          {
            path: 'diffs/:diffId',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <DiffDetailPage />
              </Suspense>
            ),
          },
        ],
      },

      // ========================================================================
      // Reports Routes
      // ========================================================================
      {
        path: 'reports',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <ReportsPage />
              </Suspense>
            ),
          },
          {
            path: ':reportId',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <ReportDetailPage />
              </Suspense>
            ),
          },
        ],
      },

      // ========================================================================
      // Bugs Routes
      // ========================================================================
      {
        path: 'bugs',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <BugsPage />
              </Suspense>
            ),
          },
          {
            path: ':bugId',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <BugDetailPage />
              </Suspense>
            ),
          },
        ],
      },

      // ========================================================================
      // Analytics Routes
      // ========================================================================
      {
        path: 'analytics',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <AnalyticsPage />
              </Suspense>
            ),
          },
          {
            path: 'execution',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <ExecutionAnalyticsPage />
              </Suspense>
            ),
          },
          {
            path: 'api',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <APIAnalyticsPage />
              </Suspense>
            ),
          },
          {
            path: 'performance',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <PerformanceAnalyticsPage />
              </Suspense>
            ),
          },
          {
            path: 'visual',
            element: (
              <Suspense fallback={<LoadingFallback />}>
                <VisualAnalyticsPage />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },

  // ============================================================================
  // Admin Routes (Requires ADMIN Role)
  // ============================================================================
  {
    path: '/admin',
    element: <AdminLayoutWrapper />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <AdminDashboardPage />
          </Suspense>
        ),
      },
      {
        path: 'users',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <UsersPage />
          </Suspense>
        ),
      },
      {
        path: 'projects',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <AdminProjectsPage />
          </Suspense>
        ),
      },
      {
        path: 'audit',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <AuditPage />
          </Suspense>
        ),
      },
    ],
  },

  // ============================================================================
  // 404 Not Found
  // ============================================================================
  {
    path: '*',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <NotFoundPage />
      </Suspense>
    ),
  },
]);

// ============================================================================
// Router Component (default export)
// ============================================================================

/**
 * Main Router Component
 * Wraps RouterProvider with the configured router
 */
export const Router: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default Router;
