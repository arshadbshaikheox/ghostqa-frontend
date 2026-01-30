/**
 * Role-Based Access Guard
 * Protects routes by ensuring user has required role
 * Shows 403 Access Denied if user doesn't have permission
 */

import React, { PropsWithChildren } from 'react';
import { useAuth } from '@/contexts';
import { UserRole, ROLE_HIERARCHY } from '@/shared/constants/roles';

/**
 * RoleGuard Props
 */
export interface RoleGuardProps extends PropsWithChildren {
  allowedRoles: UserRole[];
}

/**
 * 403 Access Denied component
 */
const AccessDenied: React.FC = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-8">
      <div className="flex flex-col items-center text-center">
        {/* Lock Icon */}
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>

        {/* Error Message */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">403</h1>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Access Denied</h2>
        <p className="text-gray-600 mb-6">
          You don't have permission to access this page. Please contact your administrator if you
          believe this is an error.
        </p>

        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go Back
        </button>
      </div>
    </div>
  </div>
);

/**
 * Check if user role has permission based on role hierarchy
 * ADMIN role can access everything
 */
const hasRolePermission = (userRole: UserRole, allowedRoles: UserRole[]): boolean => {
  // ADMIN can access everything
  if (userRole === UserRole.ADMIN) {
    return true;
  }

  // Check if user's role is in the allowed roles list
  if (allowedRoles.includes(userRole)) {
    return true;
  }

  // Check if user's role hierarchy level is high enough
  // Allow access if user's role level is >= any of the allowed role levels
  const userRoleLevel = ROLE_HIERARCHY[userRole];
  const hasHierarchyPermission = allowedRoles.some(
    (allowedRole) => userRoleLevel >= ROLE_HIERARCHY[allowedRole]
  );

  return hasHierarchyPermission;
};

/**
 * RoleGuard Component
 * Checks if user has required role before rendering children
 * ADMIN role has access to everything
 * Shows 403 Access Denied if user doesn't have permission
 */
export const RoleGuard: React.FC<RoleGuardProps> = ({ allowedRoles, children }) => {
  const { user } = useAuth();

  // If no user, this should be handled by AuthGuard
  // But we'll be defensive and show access denied
  if (!user) {
    return <AccessDenied />;
  }

  // Check if user has required role
  const hasPermission = hasRolePermission(user.role, allowedRoles);

  if (!hasPermission) {
    return <AccessDenied />;
  }

  // User has permission, render children
  return <>{children}</>;
};
