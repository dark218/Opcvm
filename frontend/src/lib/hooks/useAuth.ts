'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  authService,
  AuthUser,
  homeForRole,
  setLegacyLocalStorage,
  clearLegacyLocalStorage,
} from '@/services/auth.service';

interface AuthState {
  user: AuthUser | null;
  isLoggedIn: boolean;
  userId: number | null;
  userRole: string | null;
}

const emptyState: AuthState = {
  user: null,
  isLoggedIn: false,
  userId: null,
  userRole: null,
};

export function useAuth() {
  const router = useRouter();
  const [authState, setAuthState] = useState<AuthState>(emptyState);
  const [isLoading, setIsLoading] = useState(true);

  const hydrate = useCallback(async () => {
    try {
      const res = await authService.me();
      const user = res.data.user;
      setLegacyLocalStorage(user);
      setAuthState({
        user,
        isLoggedIn: true,
        userId: user.id,
        userRole: String(user.typeusers_id),
      });
    } catch {
      clearLegacyLocalStorage();
      setAuthState(emptyState);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const login = useCallback(async (email: string, password: string) => {
    const res = await authService.login(email, password);
    const user = res.data.user;
    setLegacyLocalStorage(user);
    setAuthState({
      user,
      isLoggedIn: true,
      userId: user.id,
      userRole: String(user.typeusers_id),
    });
    return { user, redirectTo: homeForRole(user.typeusers_id, user) };
  }, []);

  const logout = useCallback(async () => {
    try { await authService.logout(); } catch { /* ignore */ }
    clearLegacyLocalStorage();
    setAuthState(emptyState);
    router.push('/accueil');
  }, [router]);

  const requireAuth = useCallback((redirectTo = '/auth/login') => {
    if (!isLoading && !authState.isLoggedIn) {
      router.push(redirectTo);
      return false;
    }
    return true;
  }, [isLoading, authState.isLoggedIn, router]);

  return {
    ...authState,
    isLoading,
    login,
    logout,
    requireAuth,
    refresh: hydrate,
  };
}
