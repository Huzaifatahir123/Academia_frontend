"use client";

import { useEffect, type ReactNode } from "react";

import { getCurrentUser } from "@/features/auth/api";
import { useAuthStore } from "@/features/auth/store/auth.store";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  useEffect(() => {
    async function initializeAuth() {
      try {
        const user = await getCurrentUser();
        useAuthStore.getState().setUser(user);
      } catch {
        useAuthStore.getState().logout();
      }
    }

    initializeAuth();
  }, []);

  return <>{children}</>;
}