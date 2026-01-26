"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api, User, getToken, clearTokens, SignUpRequest, SignInRequest } from './api';

// Admin credentials - in production, these should be in environment variables
const ADMIN_CREDENTIALS = {
  email: "admin@oxipure.com",
  password: "Admin@123",
};

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  signIn: (data: SignInRequest) => Promise<void>;
  signUp: (data: SignUpRequest) => Promise<void>;
  adminSignIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    // Check for admin session first
    const adminSession = localStorage.getItem('oxipure_admin_session');
    if (adminSession) {
      try {
        const adminData = JSON.parse(adminSession);
        if (adminData.isAdmin) {
          setUser({
            id: 'admin-001',
            email: ADMIN_CREDENTIALS.email,
            firstName: 'Admin',
            lastName: 'Oxipure',
            phone: '+91 9876543210',
            role: 'ADMIN',
          });
          setIsLoading(false);
          return;
        }
      } catch {
        localStorage.removeItem('oxipure_admin_session');
      }
    }

    const token = getToken();
    if (!token) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const response = await api.getCurrentUser();
      setUser(response.data);
    } catch {
      clearTokens();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const signIn = async (data: SignInRequest) => {
    const response = await api.signIn(data);
    setUser(response.data.user);
  };

  const signUp = async (data: SignUpRequest) => {
    const response = await api.signUp(data);
    setUser(response.data.user);
  };

  const adminSignIn = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Validate admin credentials
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const adminUser: User = {
        id: 'admin-001',
        email: ADMIN_CREDENTIALS.email,
        firstName: 'Admin',
        lastName: 'Oxipure',
        phone: '+91 9876543210',
        role: 'ADMIN',
      };
      
      // Store admin session
      localStorage.setItem('oxipure_admin_session', JSON.stringify({
        isAdmin: true,
        timestamp: Date.now(),
      }));
      
      setUser(adminUser);
      return { success: true };
    }
    
    return { success: false, error: 'Invalid admin credentials. Please check your email and password.' };
  };

  const signOut = () => {
    api.signOut();
    localStorage.removeItem('oxipure_admin_session');
    setUser(null);
  };

  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        isAdmin,
        signIn,
        signUp,
        adminSignIn,
        signOut,
        refreshUser,
      }}
    >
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
