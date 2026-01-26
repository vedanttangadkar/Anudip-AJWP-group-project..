"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api, User, getToken, clearTokens, SignUpRequest, SignInRequest } from './api';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (data: SignInRequest) => Promise<void>;
  signUp: (data: SignUpRequest) => Promise<void>;
  signOut: () => void;
  refreshUser: () => Promise<void>;
}

interface AdminAuthContextType {
  isAdminAuthenticated: boolean;
  adminEmail: string | null;
  isAdminLoading: boolean;
  adminSignIn: (email: string, password: string) => Promise<boolean>;
  adminSignOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

// Admin credentials (in production, verify against backend database)
const ADMIN_CREDENTIALS = [
  { email: "admin@oxipure.com", password: "admin123456" },
  { email: "admin@example.com", password: "securepass123" },
];

const ADMIN_TOKEN_KEY = "oxipure_admin_token";
const ADMIN_EMAIL_KEY = "oxipure_admin_email";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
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

  const signOut = () => {
    api.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        signIn,
        signUp,
        signOut,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [isAdminLoading, setIsAdminLoading] = useState(true);

  // Check for existing admin session on mount
  useEffect(() => {
    const token = localStorage.getItem(ADMIN_TOKEN_KEY);
    const email = localStorage.getItem(ADMIN_EMAIL_KEY);
    if (token && email) {
      setIsAdminAuthenticated(true);
      setAdminEmail(email);
    }
    setIsAdminLoading(false);
  }, []);

  const adminSignIn = async (email: string, password: string): Promise<boolean> => {
    setIsAdminLoading(true);
    try {
      // Simulate authentication delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Verify credentials
      const isValid = ADMIN_CREDENTIALS.some(
        (cred) => cred.email === email && cred.password === password
      );

      if (isValid) {
        const token = `admin_token_${Date.now()}_${Math.random()}`;
        localStorage.setItem(ADMIN_TOKEN_KEY, token);
        localStorage.setItem(ADMIN_EMAIL_KEY, email);
        setIsAdminAuthenticated(true);
        setAdminEmail(email);
        return true;
      }
      return false;
    } finally {
      setIsAdminLoading(false);
    }
  };

  const adminSignOut = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_EMAIL_KEY);
    setIsAdminAuthenticated(false);
    setAdminEmail(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        isAdminAuthenticated,
        adminEmail,
        isAdminLoading,
        adminSignIn,
        adminSignOut,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}
