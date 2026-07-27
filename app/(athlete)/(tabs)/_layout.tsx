import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import {
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  colors,
  fontSizes,
  fontWeights,
  radii,
  spacing,
} from "../../../theme/tokens";

type TabIconProps = {
  focused: boolean;
  color: string;
  size: number;
};

function DashboardIcon({
  focused,
  color,
  size,
}: TabIconProps) {
  return (
    <View
      style={[
        styles.iconContainer,
        focused && styles.iconContainerActive,
      ]}
    >
      <Ionicons
        name={focused ? "grid" : "grid-outline"}
        size={size}
        color={color}
      />
    </View>
  );
}

function RunsIcon({
  focused,
  color,
  size,
}: TabIconProps) {
  return (
    <View
      style={[
        styles.iconContainer,
        focused && styles.iconContainerActive,
      ]}
    >
      <Ionicons
        name={focused ? "stats-chart" : "stats-chart-outline"}
        size={size}
        color={color}
      />
    </View>
  );
}

function RunIcon({
  focused,
}: TabIconProps) {
  return (
    <View
      style={[
        styles.runButtonOuter,
        focused && styles.runButtonOuterActive,
      ]}
    >
      <View style={styles.runButton}>
        <Ionicons
          name="add"
          size={30}
          color={colors.background}
        />
      </View>
    </View>
  );
}

function ProfileIcon({
  focused,
  color,
  size,
}: TabIconProps) {
  return (
    <View
      style={[
        styles.iconContainer,
        focused && styles.iconContainerActive,
      ]}
    >
      <Ionicons
        name={focused ? "person" : "person-outline"}
        size={size}
        color={color}
      />
    </View>
  );
}

export default function AthleteTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarItemStyle: styles.tabBarItem,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIconStyle: styles.tabBarIcon,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Home",
          tabBarAccessibilityLabel: "Dashboard",
          tabBarIcon: (props) => (
            <DashboardIcon {...props} />
          ),
        }}
      />

      <Tabs.Screen
        name="runs"
        options={{
          title: "Attività",
          tabBarAccessibilityLabel: "Storico attività",
          tabBarIcon: (props) => (
            <RunsIcon {...props} />
          ),
        }}
      />

      <Tabs.Screen
        name="run"
        options={{
          title: "Registra",
          tabBarAccessibilityLabel: "Registra nuova corsa",
          tabBarIcon: (props) => (
            <RunIcon {...props} />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={[
                styles.runLabel,
                focused && styles.runLabelActive,
              ]}
            >
              REGISTRA
            </Text>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profilo",
          tabBarAccessibilityLabel: "Profilo atleta",
          tabBarIcon: (props) => (
            <ProfileIcon {...props} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    left: spacing.md,
    right: spacing.md,
    bottom: Platform.OS === "ios" ? spacing.sm : spacing.md,
    height: Platform.OS === "ios" ? 86 : 76,
    paddingTop: spacing.sm,
    paddingBottom: Platform.OS === "ios" ? spacing.lg : spacing.sm,
    paddingHorizontal: spacing.xs,
    borderTopWidth: 0,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: radii.hero,
    backgroundColor: colors.surfaceElevated,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.2,
    shadowRadius: 22,
    elevation: 18,
  },

  tabBarItem: {
    paddingTop: spacing.xxs,
  },

  tabBarIcon: {
    marginTop: spacing.xxs,
  },

  tabBarLabel: {
    marginTop: spacing.xxs,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
  },

  iconContainer: {
    width: 40,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.pill,
  },

  iconContainerActive: {
    backgroundColor: colors.primaryMuted,
  },

  runButtonOuter: {
    position: "relative",
    top: -18,
    width: 68,
    height: 68,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 6,
    borderColor: colors.background,
    borderRadius: 34,
    backgroundColor: colors.surfaceElevated,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.32,
    shadowRadius: 14,
    elevation: 12,
  },

  runButtonOuterActive: {
    transform: [{ scale: 1.04 }],
  },

  runButton: {
    width: 54,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 27,
    backgroundColor: colors.primary,
  },

  runLabel: {
    marginTop: -10,
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.4,
  },

  runLabelActive: {
    color: colors.primary,
  },
});
