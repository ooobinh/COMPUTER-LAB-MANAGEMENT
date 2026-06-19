'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { AuthSession, AuthUser } from './types';

interface AuthContextType {
  session: AuthSession;
  login: (email: string, password: string) => Promise<AuthUser>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const adminUser: AuthUser = {
  id: 'admin-001',
  email: 'admin@labmanager.local',
  name: 'Lab Manager',
  role: 'admin',
};

const studentUser: AuthUser = {
  id: 'student-001',
  email: 'student@labmanager.local',
  name: 'Student User',
  role: 'student',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession>(() => {
    // Check localStorage for existing session
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('lab-manager-session');
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return { user: null, isAuthenticated: false };
        }
      }
    }
    return { user: null, isAuthenticated: false };
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call with delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      const matchedUser =
        email === 'admin@labmanager.local' && password === 'password123'
          ? adminUser
          : email === 'student@labmanager.local' && password === 'student123'
            ? studentUser
            : null;

      if (matchedUser) {
        const newSession: AuthSession = {
          user: matchedUser,
          isAuthenticated: true,
        };
        setSession(newSession);
        if (typeof window !== 'undefined') {
          localStorage.setItem('lab-manager-session', JSON.stringify(newSession));
        }
        return matchedUser;
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setSession({ user: null, isAuthenticated: false });
    setError(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('lab-manager-session');
    }
  }, []);

  return (
    <AuthContext.Provider value={{ session, login, logout, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
