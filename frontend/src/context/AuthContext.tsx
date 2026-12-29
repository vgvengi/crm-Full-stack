import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";

import { apiFetch } from "../lib/api";

export type User = { name: string; email: string };

type AuthState = {
  user: User | null;
  loading: boolean;
  error: boolean;
};

const AuthContext = createContext<AuthState>({
  user: null,
  loading: true,
  error: false,
});

// Single source of truth for "who is logged in". Shares the ["session"] key
// so `invalidateQueries({ queryKey: ["session"] })` after login/logout
// refreshes every consumer.
async function fetchCurrentUser(): Promise<User | null> {
  const response = await apiFetch("/auth/me");
  if (response.status === 401) return null;
  if (!response.ok) throw new Error(`Session check failed: ${response.status}`);
  const data: { user?: User } = await response.json();
  return data.user ?? null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data, isPending, isError } = useQuery({
    queryKey: ["session"],
    queryFn: fetchCurrentUser,
    retry: false,
  });

  const value = useMemo(
    () => ({ user: data ?? null, loading: isPending, error: isError }),
    [data, isPending, isError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
