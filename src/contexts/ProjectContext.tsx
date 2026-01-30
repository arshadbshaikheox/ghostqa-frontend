/**
 * Project Context
 * Manages selected project state and persistence
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Project } from '@/shared/types';
import { env } from '@/config/env';

/**
 * Storage key for localStorage
 */
const STORAGE_KEY = 'selected_project';

/**
 * Project context type definition
 */
export interface ProjectContextType {
  selectedProject: Project | null;
  selectProject: (project: Project) => void;
  clearProject: () => void;
}

/**
 * Create the project context
 */
const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

/**
 * Project Provider Props
 */
interface ProjectProviderProps {
  children: React.ReactNode;
}

/**
 * Project Provider Component
 * Wraps the application to provide selected project state and methods
 */
export const ProjectProvider: React.FC<ProjectProviderProps> = ({ children }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  /**
   * Initialize project state from localStorage on mount
   */
  useEffect(() => {
    try {
      const storedProject = localStorage.getItem(STORAGE_KEY);

      if (storedProject) {
        const parsedProject = JSON.parse(storedProject) as Project;
        setSelectedProject(parsedProject);
      } else if (env.isDevelopment()) {
        // Auto-select mock project in development mode
        const mockProject: Project = {
          id: 'demo-project-1',
          name: 'Demo Project',
          description: 'A demo project for development and testing',
          baseUrl: 'https://demo.example.com',
          environment: 'development',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdBy: 'dev-user-1',
          memberCount: 5,
        };
        setSelectedProject(mockProject);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mockProject));
      }
    } catch (error) {
      console.error('Failed to restore selected project:', error);
      // Clear potentially corrupted data
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  /**
   * Select project handler
   * Stores project in state and localStorage
   */
  const selectProject = useCallback((project: Project) => {
    try {
      setSelectedProject(project);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch (error) {
      console.error('Failed to save selected project:', error);
      throw new Error('Failed to select project. Please try again.');
    }
  }, []);

  /**
   * Clear project handler
   * Removes project from state and localStorage
   */
  const clearProject = useCallback(() => {
    try {
      setSelectedProject(null);
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear selected project:', error);
      // Force clear state even if localStorage fails
      setSelectedProject(null);
    }
  }, []);

  /**
   * Context value
   */
  const value: ProjectContextType = {
    selectedProject,
    selectProject,
    clearProject,
  };

  // Don't render children until project state is restored from localStorage
  if (!isInitialized) {
    return null;
  }

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
};

/**
 * Custom hook to use the project context
 * @throws {Error} If used outside of ProjectProvider
 */
export const useProject = (): ProjectContextType => {
  const context = useContext(ProjectContext);

  if (context === undefined) {
    throw new Error('useProject must be used within a ProjectProvider');
  }

  return context;
};
