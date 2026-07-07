import { useSyncExternalStore } from "react";

interface AuthUser {
  name: string;
  email: string;
}

const STORAGE_KEY = "auth_user_v1";
const isBrowser = typeof window !== "undefined";

const load = (): AuthUser | null => {
  if (!isBrowser) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
};

let user: AuthUser | null = isBrowser ? load() : null;
const listeners = new Set<() => void>();

const persist = () => {
  if (isBrowser) {
    if (user) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else window.localStorage.removeItem(STORAGE_KEY);
  }
  listeners.forEach((l) => l());
};

export const authStore = {
  get: () => user,
  signIn: (u: AuthUser) => {
    user = u;
    persist();
  },
  signOut: () => {
    user = null;
    persist();
  },
};

export const useAuthUser = (): AuthUser | null =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => user,
    () => null,
  );
