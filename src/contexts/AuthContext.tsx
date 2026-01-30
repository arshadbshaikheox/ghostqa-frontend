/**
 * Authentication Context
 * Manages user authentication state, token persistence, and auth-related operations
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from '@/shared/types';
import { UserRole } from '@/shared/constants';
import { env } from '@/config/env';

/**
 * Storage keys for localStorage
 */
const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER: 'auth_user',
} as const;

/**
 * Authentication context type definition
 */
export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

/**
 * Create the authentication context
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Authentication Provider Props
 */
interface AuthProviderProps {
  children: React.ReactNode;
}

/**
 * Authentication Provider Component
 * Wraps the application to provide authentication state and methods
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  /**
   * Initialize auth state from localStorage on mount
   */
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem(STORAGE_KEYS.TOKEN);
      const storedUser = localStorage.getItem(STORAGE_KEYS.USER);

      if (storedToken && storedUser) {
        const parsedUser = JSON.parse(storedUser) as User;
        setToken(storedToken);
        setUser(parsedUser);
      } else if (env.isDevelopment()) {
        // Auto-login with mock user in development mode
        const mockUser: User = {
          id: 'dev-user-1',
          email: 'dev@ghostqc.com',
          firstName: 'Dev',
          lastName: 'User',
          fullName: 'Dev User',
          role: UserRole.ADMIN,
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        const mockToken = 'dev-token-12345';
        setUser(mockUser);
        setToken(mockToken);
        localStorage.setItem(STORAGE_KEYS.TOKEN, mockToken);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));
      }
    } catch (error) {
      console.error('Failed to restore authentication state:', error);
      // Clear potentially corrupted data
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  /**
   * Login handler
   * Stores user and token in state and localStorage
   */
  const login = useCallback((newUser: User, newToken: string) => {
    try {
      setUser(newUser);
      setToken(newToken);
      localStorage.setItem(STORAGE_KEYS.TOKEN, newToken);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
    } catch (error) {
      console.error('Failed to save authentication state:', error);
      throw new Error('Failed to complete login. Please try again.');
    }
  }, []);

  /**
   * Logout handler
   * Clears user and token from state and localStorage
   */
  const logout = useCallback(() => {
    try {
      setUser(null);
      setToken(null);
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
    } catch (error) {
      console.error('Failed to clear authentication state:', error);
      // Force clear state even if localStorage fails
      setUser(null);
      setToken(null);
    }
  }, []);

  /**
   * Update user handler
   * Partially updates user data in state and localStorage
   */
  const updateUser = useCallback((updates: Partial<User>) => {
    setUser((prevUser) => {
      if (!prevUser) {
        console.warn('Attempted to update user when no user is logged in');
        return null;
      }

      const updatedUser = { ...prevUser, ...updates };

      try {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
      } catch (error) {
        console.error('Failed to save updated user data:', error);
      }

      return updatedUser;
    });
  }, []);

  /**
   * Computed authentication status
   */
  const isAuthenticated = !!user && !!token;

  /**
   * Context value
   */
  const value: AuthContextType = {
    user,
    token,
    isAuthenticated,
    login,
    logout,
    updateUser,
  };

  // Don't render children until auth state is restored from localStorage
  if (!isInitialized) {
    return null;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to use the authentication context
 * @throws {Error} If used outside of AuthProvider
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
