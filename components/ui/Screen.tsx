import type { ReactNode } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  colors,
  layout,
  spacing,
} from "../../theme/tokens";

type ScreenProps = {
  children: ReactNode;
  scroll?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  noHorizontalPadding?: boolean;
  noTopPadding?: boolean;
  noBottomPadding?: boolean;
};

export function Screen({
  children,
  scroll = true,
  refreshing = false,
  onRefresh,
  contentContainerStyle,
  style,
  noHorizontalPadding = false,
  noTopPadding = false,
  noBottomPadding = false,
}: ScreenProps) {
  const contentStyles = [
    styles.content,
    noHorizontalPadding && styles.noHorizontalPadding,
    noTopPadding && styles.noTopPadding,
    noBottomPadding && styles.noBottomPadding,
    contentContainerStyle,
  ];

  if (!scroll) {
    return (
      <SafeAreaView style={[styles.safeArea, style]}>
        <View
          pointerEvents="none"
          style={styles.ambientGlow}
        />

        <View style={contentStyles}>
          {children}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, style]}>
      <View
        pointerEvents="none"
        style={styles.ambientGlow}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={contentStyles}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        overScrollMode="never"
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
              progressBackgroundColor={colors.surface}
            />
          ) : undefined
        }
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    overflow: "hidden",
  },

  ambientGlow: {
    position: "absolute",
    top: -180,
    right: -160,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: colors.primaryMuted,
    opacity: 0.85,
  },

  scrollView: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    paddingTop: spacing.lg,
    paddingHorizontal: layout.screenHorizontalPadding,
    paddingBottom: layout.screenBottomPadding,
  },

  noHorizontalPadding: {
    paddingHorizontal: spacing.none,
  },

  noTopPadding: {
    paddingTop: spacing.none,
  },

  noBottomPadding: {
    paddingBottom: spacing.none,
  },
});
