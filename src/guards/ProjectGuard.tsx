/**
 * Project Context Guard
 * Protects routes by ensuring a project is selected
 * Redirects to projects page if no project is selected
 */

import React, { PropsWithChildren } from 'react';
import { Navigate } from 'react-router-dom';
import { useProject } from '@/contexts';

/**
 * Loading spinner component
 */
const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      <p className="text-gray-600">Loading project...</p>
    </div>
  </div>
);

/**
 * ProjectGuard Component
 * Checks if a project is selected before rendering children
 * Shows loading spinner while checking and redirects to /projects if no project selected
 */
export const ProjectGuard: React.FC<PropsWithChildren> = ({ children }) => {
  const { selectedProject } = useProject();

  // Show loading spinner while checking project state
  // This handles the case where the context is initializing
  if (selectedProject === null) {
    // Check if we're still initializing by looking for stored data
    const hasStoredProject = localStorage.getItem('selected_project');
    if (hasStoredProject) {
      return <LoadingSpinner />;
    }
  }

  // Redirect to projects page if no project selected
  if (!selectedProject) {
    return <Navigate to="/projects" replace />;
  }

  // Project is selected, render children
  return <>{children}</>;
};
