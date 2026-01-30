/**
 * Authentication Guard
 * Protects routes by ensuring user is authenticated
 * Redirects to login page if not authenticated
 */

import React, { PropsWithChildren } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts';

/**
 * Loading spinner component
 */
const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      <p className="text-gray-600">Checking authentication...</p>
    </div>
  </div>
);

/**
 * AuthGuard Component
 * Checks if user is authenticated before rendering children
 * Shows loading spinner while checking and redirects to /login if not authenticated
 */
export const AuthGuard: React.FC<PropsWithChildren> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();

  // Show loading spinner while checking auth state
  // This handles the case where the context is initializing
  if (user === null && !isAuthenticated) {
    // Check if we're still initializing by looking for stored data
    const hasStoredToken = localStorage.getItem('auth_token');
    if (hasStoredToken) {
      return <LoadingSpinner />;
    }
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // User is authenticated, render children
  return <>{children}</>;
};
