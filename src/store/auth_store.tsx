import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "../interfaces/User";

interface AuthState {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

// Mock auth using localStorage. Any non-empty credentials succeed.
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      async login(email, password) {
        if (!email || !password) throw new Error("Email and password are required");
        const name = email.split("@")[0];
        set({ user: { id: crypto.randomUUID(), name, email } });
      },
      async register(name, email, password) {
        if (!name || !email || !password) throw new Error("All fields are required");
        set({ user: { id: crypto.randomUUID(), name, email } });
      },
      logout() {
        set({ user: null });
      },
    }),
    { name: "staffly.auth" },
  ),
);
