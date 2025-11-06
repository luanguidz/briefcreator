import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
  token: string | null;
  userName: string | null;
  setAuth: (token: string, userName: string) => void;
  setProfile: (userName: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      userName: null,
      setAuth: (token, userName) => set({ token, userName }),
      setProfile: (userName) => set((state) => ({ token: state.token, userName })),
      logout: () => set({ token: null, userName: null })
    }),
    {
      name: "briefcreator-auth"
    }
  )
);
