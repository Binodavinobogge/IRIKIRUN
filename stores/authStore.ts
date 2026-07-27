import type { Session, User } from "@supabase/supabase-js";
import { create } from "zustand";

import type { AuthStatus, UserRole } from "../types/auth";

type AuthStore = {
  session: Session | null;
  user: User | null;
  role: UserRole | null;
  status: AuthStatus;

  setAuthenticated: (
    session: Session,
    role: UserRole,
  ) => void;

  setUnauthenticated: () => void;
  setInitializing: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  session: null,
  user: null,
  role: null,
  status: "initializing",

  setAuthenticated: (session, role) => {
    set({
      session,
      user: session.user,
      role,
      status: "authenticated",
    });
  },

  setUnauthenticated: () => {
    set({
      session: null,
      user: null,
      role: null,
      status: "unauthenticated",
    });
  },

  setInitializing: () => {
    set({
      status: "initializing",
    });
  },
}));
