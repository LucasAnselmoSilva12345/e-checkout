'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { User } from '../model/types';
import { authService } from '../services/auth-service';

type AuthContextType = {
  user: User | null;
  loginUser: (email: string, password: string) => void;
  signupUser: (email: string, password: string, name?: string) => void;
  logoutUser: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(authService.getCurrentUser());
  }, []);

  function loginUser(email: string, password: string) {
    setUser(authService.login(email, password));
  }

  function signupUser(email: string, password: string, name?: string) {
    setUser(authService.signup(email, password, name));
  }

  function logoutUser() {
    authService.logout();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loginUser, signupUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
