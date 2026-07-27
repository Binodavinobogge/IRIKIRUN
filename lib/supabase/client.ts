import "expo-sqlite/localStorage/install";

import { AppState, Platform } from "react-native";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabasePublishableKey =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (
  !supabaseUrl ||
  supabaseUrl === "INSERISCI_QUI_LA_PROJECT_URL"
) {
  throw new Error(
    "EXPO_PUBLIC_SUPABASE_URL non configurata correttamente nel file .env.",
  );
}

if (
  !supabasePublishableKey ||
  supabasePublishableKey ===
    "INSERISCI_QUI_LA_PUBLISHABLE_O_ANON_KEY"
) {
  throw new Error(
    "EXPO_PUBLIC_SUPABASE_ANON_KEY non configurata correttamente nel file .env.",
  );
}

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey,
  {
    auth: {
      storage: localStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);

if (Platform.OS !== "web") {
  AppState.addEventListener("change", (state) => {
    if (state === "active") {
      supabase.auth.startAutoRefresh();
    } else {
      supabase.auth.stopAutoRefresh();
    }
  });
}
