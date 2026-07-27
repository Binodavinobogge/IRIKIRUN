import { Stack } from "expo-router";

import { colors } from "../../theme/tokens";

export default function AdminLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
        animationDuration: 250,
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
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

      <Stack.Screen
        name="admin-dashboard"
        options={{
          animation: "fade",
          gestureEnabled: false,
        }}
      />

      <Stack.Screen
        name="reviews"
        options={{
          animation: "slide_from_right",
          gestureEnabled: true,
        }}
      />
    </Stack>
  );
}
