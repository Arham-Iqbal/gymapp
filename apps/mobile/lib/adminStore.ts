// Admin session state (web-only console). Separate from member auth.
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ADMIN_EMAIL, ADMIN_PASSWORD } from "./config";

interface AdminState {
  authed: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export const useAdmin = create<AdminState>()(
  persist(
    (set) => ({
      authed: false,
      login: (email, password) => {
        const ok =
          email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD;
        if (ok) set({ authed: true });
        return ok;
      },
      logout: () => set({ authed: false }),
    }),
    { name: "iron-admin", storage: createJSONStorage(() => AsyncStorage) }
  )
);
