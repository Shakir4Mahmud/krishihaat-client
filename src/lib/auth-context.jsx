"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, clearSession, endpoints, getToken, saveSession } from "./api";
import { dashboardPath } from "./constants";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    // Defer the no-token update so the effect body never calls setState directly.
    Promise.resolve().then(() => {
      if (!active) return;
      if (!getToken()) {
        setLoading(false);
        return;
      }
      api(endpoints.session, { auth: true })
        .then((data) => { if (active) setUser(data.user); })
        .catch(() => { if (active) clearSession(); })
        .finally(() => { if (active) setLoading(false); });
    });
    return () => { active = false; };
  }, []);

  const signIn = useCallback((token, nextUser) => {
    saveSession(token, nextUser);
    setUser(nextUser);
  }, []);

  const signOut = useCallback(async () => {
    try {
      await api(endpoints.logout, { method: "POST", auth: true });
    } catch {
      // Local state is cleared regardless of the network result.
    }
    clearSession();
    setUser(null);
  }, []);

  const refresh = useCallback(async () => {
    if (!getToken()) return null;
    const data = await api(endpoints.session, { auth: true });
    setUser(data.user);
    return data.user;
  }, []);

  const updateUser = useCallback((patch) => {
    setUser((current) => (current ? { ...current, ...patch } : current));
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, isAuthenticated: Boolean(user), signIn, signOut, refresh, updateUser, dashboardPath }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
