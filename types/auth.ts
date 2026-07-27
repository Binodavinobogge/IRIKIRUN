import type { Session, User } from "@supabase/supabase-js";

export type UserRole = "athlete" | "admin";

export type AuthStatus =
  | "initializing"
  | "authenticated"
  | "unauthenticated";

export type AuthState = {
  session: Session | null;
  user: User | null;
  role: UserRole | null;
  status: AuthStatus;
};
