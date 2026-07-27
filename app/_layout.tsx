import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { AuthBootstrap } from "../components/AuthBootstrap";
import { useAuthStore } from "../stores/authStore";
import { colors } from "../theme/tokens";

function RootNavigator() {
  const status = useAuthStore((state) => state.status);
  const role = useAuthStore((state) => state.role);

  const isAuthenticated = status === "authenticated";
  const isAthlete =
    isAuthenticated && role === "athlete";
  const isAdmin =
    isAuthenticated && role === "admin";

  return (
    <>
      <StatusBar
        style="light"
        backgroundColor={colors.background}
        translucent={false}
      />

      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
          animationDuration: 250,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            animation: "fade",
            gestureEnabled: false,
          }}
        />

        <Stack.Protected
          guard={status === "unauthenticated"}
        >
          <Stack.Screen
            name="(auth)"
            options={{
              animation: "fade",
              gestureEnabled: false,
            }}
          />
        </Stack.Protected>

        <Stack.Protected guard={isAthlete}>
          <Stack.Screen
            name="(athlete)"
            options={{
              animation: "fade",
              gestureEnabled: false,
            }}
          />
        </Stack.Protected>

        <Stack.Protected guard={isAdmin}>
          <Stack.Screen
            name="(admin)"
            options={{
              animation: "fade",
              gestureEnabled: false,
            }}
          />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthBootstrap>
      <RootNavigator />
    </AuthBootstrap>
  );
}
