import {
  useEffect,
  useRef,
  type PropsWithChildren,
} from "react";
import type { Session } from "@supabase/supabase-js";

import { supabase } from "../lib/supabase/client";
import { useAuthStore } from "../stores/authStore";
import type { UserRole } from "../types/auth";

async function getUserRole(
  session: Session,
): Promise<UserRole> {
  const { data, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", session.user.id)
    .single();

  if (error) {
    throw error;
  }

  if (data.role !== "athlete" && data.role !== "admin") {
    throw new Error("Ruolo utente non valido.");
  }

  return data.role;
}

export function AuthBootstrap({
  children,
}: PropsWithChildren) {
  const initialized = useRef(false);

  const setAuthenticated = useAuthStore(
    (state) => state.setAuthenticated,
  );
  const setUnauthenticated = useAuthStore(
    (state) => state.setUnauthenticated,
  );
  const setInitializing = useAuthStore(
    (state) => state.setInitializing,
  );

  useEffect(() => {
    let isMounted = true;

    const applySession = async (
      session: Session | null,
    ) => {
      if (!isMounted) {
        return;
      }

      if (!session) {
        setUnauthenticated();
        return;
      }

      setInitializing();

      try {
        const role = await getUserRole(session);

        if (isMounted) {
          setAuthenticated(session, role);
        }
      } catch (error) {
        console.error(
          "Errore durante il recupero del profilo:",
          error,
        );

        if (isMounted) {
          setUnauthenticated();
        }
      }
    };

    const initialize = async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (!isMounted) {
        return;
      }

      if (error) {
        console.error(
          "Errore durante il recupero della sessione:",
          error,
        );
        setUnauthenticated();
        return;
      }

      await applySession(session);
      initialized.current = true;
    };

    void initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!initialized.current) {
          return;
        }

        void applySession(session);
      },
    );

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [
    setAuthenticated,
    setInitializing,
    setUnauthenticated,
  ]);

  return children;
}
