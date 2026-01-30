/**
 * Contexts Barrel Export
 * Centralized export for all context providers and hooks
 */

import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/config/query';
import { AuthProvider } from './AuthContext';
import { ProjectProvider } from './ProjectContext';

// Re-export providers
export { AuthProvider } from './AuthContext';
export { ProjectProvider } from './ProjectContext';

// Re-export hooks
export { useAuth } from './AuthContext';
export { useProject } from './ProjectContext';

// Re-export types
export type { AuthContextType } from './AuthContext';
export type { ProjectContextType } from './ProjectContext';

/**
 * App Providers Props
 */
interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * Combined App Providers Component
 * Wraps all context providers in the correct order
 * Order matters: QueryClient -> Auth -> Project
 */
export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ProjectProvider>{children}</ProjectProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};
